# Contributing

This is an experiment and not ready for use. Please open an issue before you start
on something large, above all when it changes the format.

## Getting started

The easy way, also on Windows: Visual Studio Code with the extension Dev Containers,
and Docker. Open this folder and choose **Reopen in Container**. That sets up
everything; the first time takes some minutes. Then **Terminal > Run Task** offers:

- **Run Home Assistant:** on http://localhost:8123, with fake devices. Its flows are in
  `dev/flows.yaml`. Stop it with Ctrl+C and run it again after a change to the code
- **Build the panel after every change**, if you work on `frontend/src`. Reload the
  integration in Home Assistant and then the page in the browser to see it
- **Check everything**
- **Sabotage Home Assistant**
- **Try the panel in a browser**

This also works in the browser, without installing anything: on GitHub choose **Code >
Codespaces > Create codespace on main**. Start **Run Home Assistant** in the same way, and
open port 8123 from the tab **Ports**. Leave that port on private, so only you can see it.
Stop the codespace when you are done, because the free hours go on until then.

Without a container you need Linux or macOS, [uv](https://docs.astral.sh/uv/),
[Node.js](https://nodejs.org/) 22 and `scripts/setup`.

## Every pull request

`scripts/check` runs everything below, except for the last two. GitHub runs it too.

- **Format and lint:** `ruff`, `eslint` and `prettier`, with the rules of Home Assistant
  itself. They are in `pyproject.toml` and `frontend/eslint.config.js`. When our version of
  Home Assistant goes up, take the rules over again
- **Types:** `mypy --strict`, and `tsc` for the panel
- **The panel is built:** `flow-panel.js` belongs to what is in `frontend/src`
- **Tests:** all pass, and at least 95% of the code is covered
- **Home Assistant's own checks** (`hassfest`) on the manifest, actions, icons and
  translations; these only run on GitHub
- **You understand it.** You can explain every line in your own words

Three more are too slow for every change. GitHub runs them every night. Run them yourself
when your change touches what they are about:

- `scripts/live_check` sabotages a real Home Assistant: for loading, starting, stopping and
  limits
- `scripts/compare_core` runs the script tests of Home Assistant on our engine: for the
  engine and `convert/`
- `scripts/browser_check` tries the panel in a real browser. Also look at the pictures in
  `frontend/browser/pictures`, because it does not see what is ugly

Further:

- A comment says what something is and why it is there, for somebody who opens the file for
  the first time. In simple words, with an example when that helps. Not how it works.
  When Home Assistant calls a function, they say when.
- A debug message says why something did or did not happen. It has names, never settings or
  values, because those can be a password.
- One subject for each pull request.
- A bug fix comes with a test that fails without the fix.
- New text for users goes in `translations/en.json` and `translations/nl.json`, or for
  the panel in `frontend/src/strings/`. In English and Dutch.
- An error is a key with a text under `exceptions` in the translations, see `errors.py`.
- A change to the format goes together with `docs/FORMAT.md`.
- Raise `version` in `manifest.json` when the integration itself changes.

## AI

AI tools are welcome as an aid. The same rules apply as at Home Assistant, in the
[AI policy](https://contributors.home-assistant.io/start/ai-policy/) of the Open
Home Foundation: review and understand all of it yourself, and do not let an agent
open pull requests or answer reviews on its own.

## Towards Home Assistant core

The background is
[roadmap issue 65](https://github.com/OpenHomeFoundation/roadmap/issues/65). It is
an idea there, nothing has been decided. The intended order:

1. A working demonstration here: engine first, then the editor.
2. Discuss the format there. It matters more than this code.
3. Agree on the architecture before any code is sent in.
4. Small pull requests, written and defended by a person.

A large part of this code was written with AI. Their policy allows that, but only when the
person who sends it in has reviewed all of it and can explain every change. So sending it
in takes that work first, and small pieces.

What is still different from how they work:

- The buttons, switch, shortcuts and texts of the panel are our own. Theirs are not made for
  use from outside, so this only makes sense inside their repository.
- Parts of the panel get the whole `hass` object, where they use small contexts.
- Runs have a log of their own instead of the traces of Home Assistant, and there are no
  blueprints for flows. Both need a talk with them first.

Choices made here with that in mind:

- The editor uses Lit and TypeScript, like the Home Assistant frontend. No React.
- The engine does not know about entities, so it can move to another place.
- Names, and safeguards that suit an experiment, may well not make it.
