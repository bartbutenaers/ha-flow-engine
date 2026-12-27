import assert from "node:assert/strict";
import { test } from "node:test";

import { debug, debugWhen } from "../src/ui/debug.ts";

test("messages are only shown while somebody asks for them", (context) => {
  const log = context.mock.method(console, "log", () => undefined);
  let on = false;
  debugWhen(() => on);
  debug("not this one");
  on = true;
  debug("this one", 1);
  assert.deepEqual(
    log.mock.calls.map((call) => call.arguments),
    [["Flows: this one", 1]]
  );
});
