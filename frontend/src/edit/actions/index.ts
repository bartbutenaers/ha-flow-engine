/** The toolbar while editing. A new action is a file here, and a line in the list below. */

import type { Group } from "../../actions/action.ts";
import { yaml } from "../../actions/yaml.ts";
import type { EditContext } from "../context.ts";
import { add } from "./add.ts";
import { alignBottom } from "./align-bottom.ts";
import { alignLeft } from "./align-left.ts";
import { alignRight } from "./align-right.ts";
import { alignTop } from "./align-top.ts";
import { arrange } from "./arrange.ts";
import { copy } from "./copy.ts";
import { cut } from "./cut.ts";
import { disconnect } from "./disconnect.ts";
import { duplicate } from "./duplicate.ts";
import { paste } from "./paste.ts";
import { redo } from "./redo.ts";
import { remove } from "./remove.ts";
import { run } from "./run.ts";
import { selectAll } from "./select-all.ts";
import { toggleEnabled } from "./toggle-enabled.ts";
import { undo } from "./undo.ts";

export const EDIT_ACTIONS: Group<EditContext>[] = [
  [add],
  [undo, redo],
  [run],
  [selectAll],
  [duplicate, copy, cut, paste],
  [disconnect, toggleEnabled],
  [alignLeft, alignRight, alignTop, alignBottom, arrange],
  [yaml],
  [remove],
];
