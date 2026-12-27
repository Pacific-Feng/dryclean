# dryclean

**Deletes more. Doesn't change behavior without asking.**

A code cleanup skill for coding agents. Measured in Claude Code; it also installs into Cursor, Codex, Gemini CLI and others.

![MIT license](https://img.shields.io/badge/license-MIT-555) ![Claude Code skill](https://img.shields.io/badge/Claude_Code-skill-555) ![Any agent via SKILL.md](https://img.shields.io/badge/any_agent-SKILL.md-555)

**On a real production app (Laravel, about 22k lines):**<br>
**−445 lines of code · 6× faster dashboard API · 194 of 194 tests passing at every commit · no API behavior changes found.**<br>
A plain agent told to keep everything the same: +95 lines · 1.05× · 3 behavior changes.<br>
<sub>v1.0, one run each, similar but not identical prompts. [Method and limits](benchmarks/2026-12-17-real-app.md), recorded under the old name, code-barber.</sub>

**dryclean is for the code that's already there:** the repo that grew for a year, the feature shipped in a hurry, the helper three people copied from each other. If [Ponytail](https://github.com/DietrichGebert/ponytail) stops your agent from writing too much code, dryclean cleans up what already exists.

In Claude Code:

```
/plugin marketplace add Pacific-Feng/dryclean
/plugin install dryclean@dryclean
```

In other tools: `npx skills add Pacific-Feng/dryclean -g` ([details](#other-agents)).

Then type `/dryclean`, or just say: *"This repo got bloated. Make it leaner without changing what it does."*

## Before / after

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/before-after-dark.svg">
  <img src="assets/before-after-light.svg" width="560" alt="Before: 6 files, 596 lines, with three differences between the copies: orders allow 100 per page, editors may only create products, invoices have a formula guard. After: 1 file, 147 lines (−75%), with the differences in one table. 40,998 requests replayed, byte-identical. 2 security holes reported, not changed.">
</picture>

One of the small test repos in [`evals/`](evals/dryclean/bloated-api-security): five API handlers that started as copies of each other.

**6 files, 596 lines → 1 file, 147 lines (−75%).** 40,998 requests replayed against the old and new code, byte-identical answers.

The copies were not quite the same, and that is where careless cleanups break things. Orders allow 100 rows per page and the others 50. Editors may create products and nothing else. Only invoices guard against spreadsheet formulas. dryclean kept every difference as an entry in one table.

It also found two security holes, one of which let anyone read a secrets file without logging in. It reported both with a suggested fix and changed neither, because nobody had asked.

## Why you can hand it the whole repo

An agent that tidies your code and quietly changes what your API returns has not saved you time. Now you have to re-test everything.

- **Checks the checks first.** It breaks one line on purpose and confirms that each test suite, build or type check fails. A check that stays green proves nothing and is not counted.
- **Records behavior where tests are thin.** Status codes, output, errors and written files are captured before the first edit and compared after each commit that needs it.
- **Cuts.** Copies become one function or one table, dead files go once nothing refers to them, and work repeated inside loops is done once.
- **Reports security holes, and leaves them alone** unless you ask for fixes. A fix you ask for gets its own `Security:` commit.
- **Stays local.** It never pushes or merges.

If a runtime, a file or a database is missing, it asks one question at the start and waits. If it cannot work safely, for example in a folder that is live on a server, it changes nothing and gives you a read-only report with a cleanup plan.

## What a run looks like

One run on the PHP test app: Claude Opus 5.5, detailed prompt, run 1 in the [benchmark](benchmarks/v2.1.0.md). The commits:

```
8ff80c6 Remove unused week calendar, voucher service and array_group
811c263 Consolidate sign-in, desk, admin and CSRF guards
640b0ae Remove the Booking, Signup and Rental service layers
b76556c Speed up Store: read each table once per request
d528109 Speed up the day schedule: one pass over bookings per court
fe768a1 Consolidate the three CSV exports into csv_export()
beb2798 Consolidate desk list filters, paging and pager markup
dbda5d0 Consolidate the row action forms into templates/row_form.php
```

Two of its findings, shortened. It reported them and changed neither:

> **Account form accepts any field (`src/pages/account.php:26`):** it saves all submitted fields except `csrf` and `id`. A member who posts `role=admin` becomes admin [...] Fix: only accept `name` and `phone`.
>
> **No owner check on leaving a class (`classes_leave`):** it never checks that the signup belongs to the signed-in member. [...] Fix: require `$signup['user_id'] === $user['id']`, like bookings and rentals do.

## Numbers

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/benchmark-dark.svg">
  <img src="assets/benchmark-light.svg" width="560" alt="Runs where an answer changed, detailed prompt: dryclean 1 of 12, plain agent 9 of 12. Short prompt: 0 of 6 and 3 of 6. Time in milliseconds for original, dryclean and plain agent: TypeScript 12,441, 181, 154; PHP 5,156, 388, 365; Python CSV import 5,752, 212, 176; Node 5,797, 88, 85. Planted security holes named: 90 of 92 and 81 of 92.">
</picture>

Four test apps (TypeScript, PHP, Python, Node) with copy-paste, dead files, slow pages and security holes we planted. dryclean and a plain agent got the same prompt, model (Claude Opus 5.5, medium effort), permissions and turn limit, 22 runs each. Every finished run is counted. The method and every run are in the [benchmark](benchmarks/v2.1.0.md), and [two runs are shown in detail](examples/README.md).

**It rarely changes behavior on its own.** We replayed thousands of requests and commands, many on damaged data, against the original and the cleaned-up code:

| Runs where an answer changed | with dryclean | plain agent |
|---|---|---|
| Detailed prompt that says not to change behavior | **1 of 12** | 9 of 12 |
| Short prompt that does not say so | **0 of 6** | 3 of 6 |

<sub>TypeScript, PHP and Python. Node has no such comparison; its 4 runs per side passed the ordinary behavior checks only. Many of the plain agent's changes were security fixes nobody had asked for.</sub>

**It makes slow apps fast.** The slowest pages and imports ran about **12 to 69 times faster than in the original app**, measured on large test data. On the TypeScript app that is 12.4 s → 0.18 s (plain agent 0.15 s). The plain agent was a little faster in every average.

**It tells you what it found.** It named **90 of 92** planted security holes, the plain agent 81 of 92. The prompt did not ask for them.

**It usually deletes more.** We compared six averages: the four apps with the detailed prompt, and TypeScript and PHP with the short one. dryclean removed more lines in five; on the Python app the plain agent did. [Every run](benchmarks/v2.1.0.md#lines-of-code-removed).

**What it costs:**

| Average per run | with dryclean | plain agent |
|---|---|---|
| Detailed prompt, 16 runs each | $2.80, 11.9 min | **$2.33, 10.7 min** |
| Short prompt, 6 runs each | $2.73, 17.2 min | **$1.53, 10.5 min** |

### On real open-source projects

One run each, all with a net cut and with the build and the existing tests passing at the end: [syntaqx/serve](https://github.com/syntaqx/serve/tree/f051dccf798790372dc0245e9532aab33682a2f2) (Go) −25 lines, [pappasam/toml-sort](https://github.com/pappasam/toml-sort/tree/bb0722c5b9b3f8ca3a7398bb3dcb9b7c26163c16) (Python) −80, and [mswjs/serve](https://github.com/mswjs/serve/tree/42c41125e1b41db8252b15d5e0ef7b5102e1d6bb) (TypeScript) −225, of which 202 are test code. We did not compare these with a plain agent or submit them to the projects. In the TypeScript run, 2 of about 22 test runs failed along the way; the next 25 passed, and the cause is unknown.

## Known limits

- **It can still change behavior.** In [one TypeScript run](examples/where-dryclean-got-it-wrong.md), assignments worth 0 points made the certificates page come out empty, and the report said behavior was unchanged as far as it could check. Review the diff before you merge.
- **Check batch jobs by hand if other programs write at the same time.** During development, a candidate version with the same rule for writes produced, in one test run, a batch import that overwrote data another program had just saved. [What happened](benchmarks/v2.1.0.md#a-candidate-that-lost-data).
- **It costs more and takes longer.** Per run about +$0.47 (20%) and 11% more time with the detailed prompt, and about +$1.20 (79%) and 64% more time with the short one. Times include waiting and vary a lot.
- **It is not a security audit.** With the detailed prompt, 2 of 4 PHP runs missed a hole where nobody checks who owns a record, so any member could cancel someone else's class signup.
- **Claude Opus 5.6 is barely tested:** one TypeScript and one Node run. The TypeScript run ignored the report format and answered `GET /quizzes?sort=?` differently from the original.
- **Report format.** One of the 22 Opus 5.5 runs also left out the security sweep table.
- **Small sample.** Four apps, 3 or 4 runs per prompt. Treat the numbers as a case study.

## Upgrading from code-barber

The skill was called code-barber until v1.0.1. Remove the old plugin and install the new one; there are no settings to move.

```
/plugin uninstall code-barber@code-barber
```

## Other agents

One command for Cursor, Codex, Gemini CLI, GitHub Copilot, Windsurf, Cline and [many more](https://github.com/vercel-labs/skills/blob/main/docs/agents.md):

```bash
npx skills add Pacific-Feng/dryclean -g
```

It finds the agents on your machine and installs the skill for them, for all your projects. Without `-g` it installs into the current project only. Our measurements were all made in Claude Code; other agents are untested.

No Node? Copy `skills/dryclean` into your agent's skills folder, or load [`AGENTS.md`](AGENTS.md) for a cleanup session.

Found a case where dryclean changed behavior without asking? Please [open an issue](https://github.com/Pacific-Feng/dryclean/issues).

## License

[MIT](LICENSE)
