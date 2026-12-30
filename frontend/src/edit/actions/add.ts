import { mdiPlus } from "@mdi/js";

import type { Action } from "../../actions/action.ts";
import { KINDS, kindOf } from "../../nodes/index.ts";
import type { EditContext } from "../context.ts";
import { DIALOGS } from "../dialogs.ts";
import { addNodes } from "../nodes.ts";

/**
 * Add a node. First choose the type: those of Home Assistant open its own dialog, and
 * ours are added at once.
 */
export const add: Action<EditContext> = {
  label: "add_node",
  icon: mdiPlus,
  menu(context) {
    const { addWith, text } = context;
    return [
      ...DIALOGS.map((type) => {
        const { label, icon, color } = kindOf({ type });
        return { label: text(label), icon, color, run: () => addWith(type) };
      }),
      ...KINDS.flatMap(({ add: own, icon, color }) =>
        own
          ? {
              label: text(own.label),
              icon,
              color,
              run: () => addNodes(context, [own.config]),
            }
          : []
      ),
    ];
  },
};
