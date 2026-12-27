/** What is tried in a browser. A new check is a file here, and a line below. */

import type { Check } from "../check.ts";
import { connect } from "./connect.ts";
import { dark } from "./dark.ts";
import { debug } from "./debug.ts";
import { move } from "./move.ts";
import { phone } from "./phone.ts";
import { run } from "./run.ts";

export const CHECKS: Check[] = [run, move, connect, dark, phone, debug];
