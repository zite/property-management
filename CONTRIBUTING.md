# Contributing

Thanks for taking the time. This is a **Zite solution** (a database plus 2 apps and
3 automations), so contributing to it is a little different from a library, and mostly
easier.

## What we're looking for

- **Bug fixes**, especially in the ledger, statements, lease lifecycle or reports SQL.
- **Report columns, filters and charge types.** Additive work that fits the existing
  shapes.
- **Accessibility and keyboard** fixes. These tools are meant to be usable
  without a mouse; anywhere they are not is a bug.
- **Copy and clarity.** This template is read by people who just installed it. If
  a label or empty state confused you, it will confuse them.

Please open an issue before a large change, so we can agree the shape first.

## Getting a workspace to develop against

Server functions (`src/functions/*.functions.ts`) and automations run on Zite's
runtime, not on your machine, and there is no local database, so you need a workspace
of your own before the app will load data. Install the solution into one by following
[Install it in your own workspace](README.md#install-it-in-your-own-workspace). It
takes a few minutes. For data to work against, load the sample company from the
bottom of Settings → Organization.

Then make your changes in a Zite sandbox over MCP (or in the Zite editor): edit,
`check_app`, `commit`, and `publish_app` the apps and automations you changed. To work
from a clone of this repo, copy your changes into the sandbox the same way the install
prompt copies the repo.

Locally you can install, check and build:

```bash
npm install
npm run check   # route tree, type-check and loader rules for every app and automation
npm run build   # vite build of every app and automation
```

## Before you open a pull request

```bash
npm run check
npm run build
```

CI runs the same two commands on every pull request.

**A clean type-check is not proof.** SQL identifier mistakes and bad joins only
surface at runtime, because `zite.sql()` takes strings. Exercise the server functions
you touched against a real workspace and check the logs before calling it done.

## House rules for the code

These are load-bearing. See
[Decisions worth knowing](README.md#decisions-worth-knowing-before-extending-it)
for the why.

- **Never trust an id for who is acting.** Server functions resolve the actor from
  the session, never from an id in the request.
- **Validate input on the server.** Declare the schema with `.validator(...)` and
  parse it in the handler with `parseInput`, so a bad request gets a sentence a person
  can read.
- **One zod.** The repo has zod 4 and the code imports its v3-compatible API
  (`import { z } from 'zod/v3'`). Use the same import in new files.
- **Foreign keys are text.** Cast the uuid side in joins
  (`a.id::text = b."aId"`), and remember unset text is `''`, never `NULL`, so
  `IS NULL` matches nothing.
- **Write in small batches.** The live database rejects write bursts.
- **Match the surrounding style.** No formatter is enforced; the existing code is
  the spec.

## Licence

By contributing you agree your work is licensed under the [MIT Licence](LICENSE).
