# dryclean

**Deletes more. Doesn't change behavior without asking.**

![MIT license](https://img.shields.io/badge/license-MIT-555) ![Claude Code skill](https://img.shields.io/badge/Claude_Code-skill-555) ![Any agent via SKILL.md](https://img.shields.io/badge/any_agent-SKILL.md-555)

Coding agents love to copy. A year later you have five files that look the same, and every session pays to read all five again.

But they are not quite the same:

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/spot-the-difference-dark.svg">
  <img src="assets/spot-the-difference-light.svg" width="788" alt="Before: 6 files, 596 lines (5 handlers and router.js). The handler files look alike, but orders allow 100 per page, products let editors create, invoices have a formula guard, and refunds have no id check. After: 1 file, 147 lines, with each of those differences in one table. 40,998 requests, old against new: byte-identical answers.">
</picture>

**The copy marked in red lets anyone read the API key.** `GET /refunds/..%2Fsecrets` returns it, without signing in.

dryclean merged the five files into one and kept every difference. It wrote its own script to send 40,998 requests to the old and the new code, and got byte-identical answers. Then it told the owner about the hole, and how to close it: delete `idUnchecked: true`.

One prompt, 11 minutes, $1.03. <sub>One v2.0.0 run on [our test repo](evals/dryclean/bloated-api-security), which has this hole on purpose.</sub>

## Install

It's a free skill. In Claude Code:

```
/plugin marketplace add Pacific-Feng/dryclean
/plugin install dryclean@dryclean
```

In Cursor, Codex, Gemini CLI and others:

```bash
npx skills add Pacific-Feng/dryclean -g
```

Then type `/dryclean`, or just say: *"This repo got bloated. Make it leaner without changing what it does."*

## Why not just ask Claude to clean it up?

We tried. We told plain Claude Code not to change behavior, and it still changed the app's answers in **9 of 12 runs**. With dryclean it was **1 of 12**.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/why-dark.svg">
  <img src="assets/why-light.svg" width="640" alt="Runs that changed the app's answers although told not to: plain Claude Code 9 of 12, dryclean 1 of 12. Lines removed with a short prompt, six runs each: plain Claude Code 561, dryclean 1,141. Planted security holes reported without being asked: plain Claude Code 81 of 92, dryclean 90 of 92.">
</picture>

Many of the plain agent's changes were sensible security fixes. But nobody had asked for them, and other programs may depend on the old answers. dryclean reports the hole and lets you decide. [See one case side by side](examples/unasked-behavior-change.md).

## From 12 seconds to 0.2

It doesn't only delete. The slowest pages and imports of our four test apps got **12 to 69 times faster**:

| Slow work, average time | Original | With dryclean | Just asking |
|---|---|---|---|
| TypeScript API | 12.44 s | **0.18 s** | 0.15 s |
| Node app | 5.80 s | **0.09 s** | 0.09 s |
| Python CSV import | 5.75 s | **0.21 s** | 0.18 s |
| PHP app | 5.16 s | **0.39 s** | 0.37 s |

Just asking gets you slightly faster apps. dryclean gets you nearly the same speed with far fewer changed answers.

## All the numbers

Same prompt, same model, 22 runs each:

| | Just asking | With dryclean |
|---|---|---|
| Runs that changed answers, told not to | 9 of 12 | **1 of 12** |
| Runs that changed answers, short prompt that didn't say | 3 of 6 | **0 of 6** |
| Planted security holes reported | 81 of 92 | **90 of 92** |
| Lines removed, TypeScript | 183 | **245** |
| Lines removed, PHP | 141 | **238** |
| Lines removed, Node | 127 | **133** |
| Lines removed, Python | **647** | 543 |
| Lines removed, TypeScript, short prompt | 175 | **232** |
| Lines removed, PHP, short prompt | 12 | **148** |
| Cost per run | **$1.53–$2.33** | $2.73–$2.80 |

<sub>v2.1.0 with Claude Opus 5.5 on four test apps we wrote. Lines are averages per run; times are from the detailed prompt. Answers were compared on the TypeScript, PHP and Python apps. [Method and every run](benchmarks/v2.1.0.md).</sub>

## On real code

**A production Laravel app, about 22,000 lines.** Both agents were asked to make it faster and keep everything the same:

| | Plain agent | dryclean |
|---|---|---|
| Dashboard API | 1.05× faster | **6.4× faster** |
| Lines of code | +95 | **−445** |
| Behavior changes found in review | 3 | **none in the API** |

All 194 tests passed at every one of dryclean's 19 commits.

<sub>v1.0, under the old name code-barber. One run each, with similar but not identical prompts. [Method and limits](benchmarks/2026-12-17-real-app.md).</sub>

**Three open-source projects**, one v2.1.0 run each. The build and the existing tests passed at the end:

| Project | Net lines |
|---|---|
| [mswjs/serve](https://github.com/mswjs/serve/tree/42c41125e1b41db8252b15d5e0ef7b5102e1d6bb) (TypeScript) | −225, of which 202 are test code |
| [pappasam/toml-sort](https://github.com/pappasam/toml-sort/tree/bb0722c5b9b3f8ca3a7398bb3dcb9b7c26163c16) (Python) | −80 |
| [syntaqx/serve](https://github.com/syntaqx/serve/tree/f051dccf798790372dc0245e9532aab33682a2f2) (Go) | −25 |

<sub>Not compared with a plain agent, and not submitted to the projects. In the mswjs/serve run, 2 of about 22 test runs failed along the way; the next 25 passed, and the cause is unknown.</sub>

## How it keeps your app the same

- **It tests your tests first.** It breaks a line on purpose to see whether each check notices. A check that stays green proves nothing, so it doesn't count.
- **It records before it cuts.** Where tests are thin, it saves the app's output, errors and written files first, then compares them after the change.
- **It finishes the slow parts.** Work that runs once per row becomes one step for all rows.
- **It tells you about security holes, and leaves the decision to you.** Ask for a fix, and it gets its own commit.
- **It works in small local commits.** You can review or revert them one by one. It never pushes or merges.

If something is missing, it asks one question at the start. If it can't work safely, it changes nothing and gives you a plan instead.

## What you come back to

From one real run on our PHP test app:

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

And a finding you would want to know about, shortened:

> **Account form accepts any field (`src/pages/account.php:26`):** it saves all submitted fields except `csrf` and `id`. A member who posts `role=admin` becomes admin [...] Fix: only accept `name` and `phone`.

## What it costs, and why

| Average per run | Just asking | With dryclean |
|---|---|---|
| Detailed prompt (16 runs each) | **$2.33, 10.7 min** | $2.80, 11.9 min |
| Short prompt (6 runs each) | **$1.53, 10.5 min** | $2.73, 17.2 min |

dryclean does more work per run: 38 turns against 30 with the detailed prompt, and 40 against 19 with the short one. It tests the checks, compares before and after, searches for security holes and writes a longer report.

If you are cleaning up a throwaway script, just ask your agent. If other people or programs depend on the code, use dryclean.

## When it goes wrong

We publish our failures too. [In the one run out of 12](examples/where-dryclean-got-it-wrong.md), a rewritten condition emptied a certificates page for assignments worth 0 points, and the report didn't notice.

The real rate may be higher than 1 in 12. After v2.1.0 we tested two small changes to the skill, and 3 of those 11 compared runs changed an answer on unusual data. [We released neither](benchmarks/v2.1.0.md#two-changes-we-did-not-release). **Review the diff before you merge**, as you would for a colleague.

<details>
<summary>All known limits</summary>

- **Batch jobs that share data with other programs need a manual check.** During development, a candidate version with the same rule for writes produced, in one test run, an import that overwrote data another program had just saved. [What happened](benchmarks/v2.1.0.md#a-candidate-that-lost-data).
- **It is not a security audit.** With the detailed prompt, 2 of 4 PHP runs missed a hole where nobody checks who owns a record.
- **It was measured in Claude Code with Opus 5.5.** It installs into other agents, but we have not tested the results there. Opus 5.6 had only two runs: the TypeScript one ignored the report format and answered `GET /quizzes?sort=?` differently from the original.
- **The behavior comparison covers TypeScript, PHP and Python.** The Node app only had ordinary behavior checks. With a short prompt that does not forbid changes, answers changed in 0 of 6 dryclean runs and 3 of 6 plain runs.
- **It does not win everywhere.** With the detailed prompt it removed more lines on three of the four apps; on the Python app the plain agent removed more. The plain agent's apps were also slightly faster on average in every test.
- **Report format.** One of the 22 Opus 5.5 runs left out the security sweep table.
- **The sample is small:** four apps we wrote ourselves, 3 or 4 runs per prompt. Treat it as a case study.

</details>

Found a case where dryclean changed behavior without asking? Please [open an issue](https://github.com/Pacific-Feng/dryclean/issues).

## Other agents

`npx skills add` finds the agents on your machine, including Cursor, Codex, Gemini CLI, GitHub Copilot, Windsurf, Cline and [many more](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). With `-g` it installs for all your projects, without it only for the current one.

No Node? Copy `plugins/dryclean/skills/dryclean` into your agent's skills folder, or load [`AGENTS.md`](AGENTS.md) for a cleanup session.

Upgrading from code-barber (v1.0.1 or older)? Remove it with `/plugin uninstall code-barber@code-barber`, then install dryclean. If [Ponytail](https://github.com/DietrichGebert/ponytail) stops your agent from writing too much code, dryclean cleans up what is already there.

## License

[MIT](LICENSE)
