/** What is tried in a browser. A new check is a file here, and a line below. */

import type { Check } from "../check.ts";
import { add, addPhone } from "./add.ts";
import { arrange } from "./arrange.ts";
import { connect } from "./connect.ts";
import { dark } from "./dark.ts";
import { debug } from "./debug.ts";
import { logo } from "./logo.ts";
import { move } from "./move.ts";
import { values, valuesDark } from "./values.ts";
import { yaml, yamlPhone } from "./yaml.ts";
import { phone } from "./phone.ts";
import { purpose } from "./purpose.ts";
import { rename } from "./rename.ts";
import { run } from "./run.ts";
import { settings } from "./settings.ts";
import { together } from "./together.ts";
import { togetherPhone } from "./together-phone.ts";

export const CHECKS: Check[] = [
  run,
  move,
  connect,
  arrange,
  add,
  addPhone,
  rename,
  values,
  valuesDark,
  purpose,
  settings,
  yaml,
  yamlPhone,
  dark,
  phone,
  debug,
  together,
  togetherPhone,
  logo,
];
