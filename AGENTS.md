# Instructions for AI assistants

Flow engine is a custom integration for Home Assistant: automations as nodes and
connections, next to the standard automations. It is an experiment. The hope is
that Home Assistant adopts the idea one day, so work the way core works.

Read these before you change anything:

- [docs/FORMAT.md](docs/FORMAT.md): what `flows.yaml` looks like and what it means
- [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md): how the code works, and why
- [CONTRIBUTING.md](CONTRIBUTING.md): what every change must meet

## Commands

```bash
scripts/setup       # once: makes .venv with Home Assistant and the test tools
scripts/check       # format, lint, types and tests, the same as on GitHub
scripts/develop     # Home Assistant on http://localhost:8123, with dev/flows.yaml
npm --prefix frontend run build  # after a change in frontend/src
scripts/compare_core  # runs the script tests of Home Assistant on our engine
scripts/live_check  # sabotages a real Home Assistant in a temporary folder
scripts/browser_check  # tries the panel in a real browser, and keeps pictures
```

One test: `.venv/bin/python tests/run.py -k test_modes`. Do not call `pytest`
directly, see "Testing" in the architecture document.

## Rules

- Run `scripts/check` before you say that something works. Also run
  `scripts/live_check` after a change to loading, starting, stopping or limits.
- Check Home Assistant APIs in the installed source, under
  `.venv/lib/python3*/site-packages/homeassistant`. The trigger and condition
  helpers change often, so memory and older examples are regularly wrong.
- A flow that goes wrong must never take Home Assistant down. Every new way to
  fail needs a safeguard and a test that makes it fail.
- Do not change the format without the owner's agreement, and update
  `docs/FORMAT.md` in the same change.
- Nodes hold plain Home Assistant settings. Do not invent own names for something
  that Home Assistant already has.
- Run `scripts/browser_check` after a change to the panel, and look at its pictures: wide,
  as on a phone, and in the dark theme. Add a check for what is new.
- Texts of the panel are in English and Dutch, in `frontend/src/strings/`.
- Keep it small. A person has to understand and defend every line.
- One node type, keyword, button, card or gesture is one file, and does not know about
  the others. No `if type == ...` anywhere else: what differs per type goes in its own
  file. See "Adding something" in the architecture document.
- The goal is that graphs replace the tree inside Home Assistant, with classic YAML
  still working through `convert/`. So a converted automation must do exactly the
  same. Add a case to `tests/classic.yaml` for everything you change there, and run
  `scripts/compare_core`.
- Never install this on, or restart, somebody's Home Assistant without a clear yes
  for that one time.
- Never open an issue or pull request, or post a comment, at a Home Assistant
  project. See "Towards Home Assistant core" in CONTRIBUTING.md.
- There is no README on purpose: nobody should start using this yet.
- Comment the code, so that somebody can review it quickly. Who opens a file for the first
  time has to see at once what something is and why it is there. Use simple words, explain
  words of our own such as "path", and give an example. A few lines are fine when they add
  something. How it works is in the code already.
- "Where a path is, and what it knows" is a bad comment: it only makes sense to who knows the
  code. Good is: "One route of a run: the node where it is now, and the variables it has
  there."
- When Home Assistant calls a function, say when: the code does not show that.
- Write code, comments, documents and commit messages in English. Answer people in
  their own language.

When you learn something that the next person would trip over, add it to the
document it belongs in, as part of the same change.
