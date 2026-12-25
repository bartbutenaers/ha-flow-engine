// Bundle the panel into the integration. The result is in git, because people who
// install the integration do not build it. With --check, only tell if it is up to date.
import { context } from "esbuild";
import { readFile } from "node:fs/promises";

const outfile = "../custom_components/flow/frontend/flow-panel.js";
const check = process.argv.includes("--check");

const build = await context({
  entryPoints: ["src/flow-panel.ts"],
  outfile,
  write: !check,
  bundle: true,
  format: "esm",
  target: "es2022",
  minify: true,
  legalComments: "none",
  banner: {
    js: "// Made from frontend/src, do not edit. Uses Lit (BSD-3-Clause, Google LLC).",
  },
  logLevel: "info",
});

if (process.argv.includes("--watch")) {
  await build.watch();
} else {
  const result = await build.rebuild();
  await build.dispose();
  if (
    check &&
    result.outputFiles[0].text !== (await readFile(outfile, "utf8"))
  ) {
    console.error(
      "flow-panel.js is not up to date, run: npm --prefix frontend run build"
    );
    process.exit(1);
  }
}
