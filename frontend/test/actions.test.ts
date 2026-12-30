import assert from "node:assert/strict";
import { test } from "node:test";

import type { Action } from "../src/actions/action.ts";
import { now } from "../src/actions/action.ts";
import {
  findAction,
  shortcutOf,
  shortcutText,
} from "../src/actions/shortcuts.ts";
import { EDIT_ACTIONS } from "../src/edit/actions/index.ts";
import { clipboard } from "../src/edit/clipboard.ts";
import type { EditContext } from "../src/edit/context.ts";
import { EditSession } from "../src/edit/session.ts";
import { kindFor } from "../src/nodes/index.ts";
import { type TextKey, text } from "../src/strings/index.ts";
import type { Flow, FlowNode, Settings } from "../src/types.ts";

const node = (config: Settings, links: FlowNode["links"] = {}): FlowNode => ({
  type: kindFor(config).type,
  enabled: config["enabled"] !== false,
  links,
  config,
});

/** A page that edits a flow with a trigger and two actions. */
function page(...selected: string[]) {
  const session = new EditSession(() => undefined);
  const flow = { flow_id: "", nodes: {}, layout: null } as unknown as Flow;
  session.create(flow, "Test", {});
  session.draft = {
    ...session.draft!,
    layout: { go: [0, 0], a: [300, 20], b: [300, 200] },
    nodes: {
      go: node({ trigger: "event" }, { next: ["a"] }),
      a: node({ action: "test.a" }, { next: ["b"] }),
      b: node({ action: "test.b", enabled: false }),
    },
  };
  const calls: unknown[] = [];
  const state = { selected, narrow: false, calls, fail: false };
  const context = (): EditContext =>
    ({
      session,
      draft: session.draft!,
      flow,
      selected: state.selected,
      narrow: state.narrow,
      select: (ids: string[]) => {
        state.selected = ids;
      },
      notify: (message: string) => calls.push(message),
      text: (key: TextKey, values = {}) => text("en", key, values),
      hass: {
        callWS: async (message: unknown) => {
          calls.push(message);
          if (state.fail) throw new Error("boom");
        },
      },
    }) as unknown as EditContext;
  /** Press keys. Returns if there was something to do. */
  const press = (shortcut: string) => {
    const action = findAction(EDIT_ACTIONS, context(), shortcut);
    action?.run?.(context());
    return Boolean(action);
  };
  return { state, session, context, press };
}

const labelled = (label: TextKey) =>
  EDIT_ACTIONS.flat().find(
    (action) => action.label === label
  ) as Action<EditContext>;

test("no two actions have the same shortcut", () => {
  const all = EDIT_ACTIONS.flat().flatMap(({ shortcuts }) => shortcuts ?? []);
  assert.equal(new Set(all).size, all.length);
});

test("keys are the same on every computer, with Command on a Mac", () => {
  const keys = {
    key: "Z",
    ctrlKey: true,
    metaKey: false,
    shiftKey: true,
    altKey: false,
  };
  assert.equal(shortcutOf(keys, false), "ctrl+shift+z");
  assert.equal(shortcutOf(keys, true), "shift+z");
  assert.equal(shortcutOf({ ...keys, metaKey: true }, true), "ctrl+shift+z");
  assert.equal(shortcutText("ctrl+shift+arrowup", "nl", false), "Ctrl+Shift+↑");
  assert.equal(shortcutText("ctrl+z", "nl", true), "⌘+Z");
});

test("without a chosen node there is little to do", () => {
  const { press } = page();
  clipboard.part = undefined;
  for (const key of [
    "ctrl+z",
    "ctrl+y",
    "ctrl+enter",
    "ctrl+d",
    "ctrl+c",
    "ctrl+v",
    "delete",
  ]) {
    assert.equal(press(key), false, key);
  }
  assert.equal(press("ctrl+a"), true);
});

test("copy, paste, undo and redo", () => {
  const { press, session, state, context } = page("a", "b");
  press("ctrl+c");
  assert.equal(labelled("paste").count!(context()), 2);
  press("ctrl+v");
  assert.deepEqual(state.selected, ["a_2", "b_2"]);
  const pasted = session.draft;
  press("ctrl+z");
  assert.deepEqual(Object.keys(session.draft!.nodes), ["go", "a", "b"]);
  press("ctrl+shift+z");
  assert.equal(session.draft, pasted);
  assert.equal(press("ctrl+y"), false);
  // Something new, so what was undone before does not fit anymore.
  press("ctrl+z");
  state.selected = ["b"];
  press("delete");
  assert.equal(session.canRedo, false);
  assert.deepEqual(Object.keys(session.draft!.nodes), ["go", "a"]);
});

test("cut and duplicate", () => {
  const { press, session, state } = page("a");
  press("ctrl+x");
  assert.deepEqual(session.draft!.nodes["go"]!.links, { next: [] });
  press("ctrl+v");
  assert.deepEqual(state.selected, ["a"]);
  press("ctrl+d");
  assert.deepEqual(state.selected, ["a_2"]);
});

test("switching off and on tells what it is going to do", () => {
  const { press, session, state, context } = page("a", "b");
  const toggle = EDIT_ACTIONS.flat().find(({ shortcuts }) =>
    shortcuts?.includes("ctrl+e")
  )!;
  assert.equal(now(toggle.label, context()), "toggle");
  press("ctrl+e");
  const { a, b } = session.draft!.nodes;
  assert.deepEqual(
    [a!.config, b!.config],
    [{ action: "test.a", enabled: false }, { action: "test.b" }]
  );
  assert.deepEqual(a!.links, { next: ["b"] });
  state.selected = ["a"];
  assert.equal(now(toggle.label, context()), "enable");
  state.selected = ["b"];
  assert.equal(now(toggle.label, context()), "disable");
});

test("aligning needs two nodes and a wide screen", () => {
  const { press, session, state } = page("go", "a");
  press("ctrl+shift+arrowdown");
  assert.deepEqual(session.draft!.layout!["go"], [0, 20]);
  state.narrow = true;
  assert.equal(press("ctrl+shift+arrowup"), false);
});

test("only actions can be tried, also a disabled one", async () => {
  const { state, context, session } = page("go", "a");
  const run = labelled("run_nodes");
  assert.equal(run.enabled!(context()), false);
  state.selected = ["a", "b"];
  assert.equal(run.enabled!(context()), true);
  await run.run?.(context());
  const sequence = [{ action: "test.a" }, { action: "test.b" }];
  assert.deepEqual(state.calls, [
    { type: "execute_script", sequence },
    "Done: A, B",
  ]);
  state.fail = true;
  await run.run?.(context());
  assert.equal(session.error, "A, B failed: boom");
});
