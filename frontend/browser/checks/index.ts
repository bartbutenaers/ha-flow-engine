/** What is tried in a browser. A new check is a file here, and a line below. */

import type { Check } from "../check.ts";
import { beside, besideDark } from "./beside.ts";
import { connect } from "./connect.ts";
import { dark } from "./dark.ts";
import { debug } from "./debug.ts";
import { logo } from "./logo.ts";
import { move } from "./move.ts";
import { phone } from "./phone.ts";
import { run } from "./run.ts";
import { together } from "./together.ts";
import { togetherPhone } from "./together-phone.ts";

export const CHECKS: Check[] = [
  run,
  move,
  connect,
  beside,
  besideDark,
  dark,
  phone,
  debug,
  together,
  togetherPhone,
  logo,
];
