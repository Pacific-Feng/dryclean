# dryclean

**Your AI cleaned up the code. What else did it change?**

![MIT license](https://img.shields.io/badge/license-MIT-555) ![Claude Code skill](https://img.shields.io/badge/Claude_Code-skill-555) ![Any agent via SKILL.md](https://img.shields.io/badge/any_agent-SKILL.md-555)

We gave Claude three messy apps, 24 times in all, and said: clean this up, but keep it working exactly as it does. Then we asked the old and the new app the same questions, up to 6,424 per app, and compared every answer.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/what-changed-dark.svg">
  <img src="assets/what-changed-light.svg" width="638" alt="Each box is one run. Just asking Claude: 9 of 12 runs changed the app's answers, namely 4 of 4 on the TypeScript app, 1 of 4 on PHP and 4 of 4 on Python. With dryclean: 1 of 12, on the TypeScript app.">
</picture>

Many of those changes were well meant, like a security fix, and often the report said so. But nobody had asked for them, and other programs may count on the old answers.

dryclean is a free skill for coding agents. It rebuilds how the code is put together, leaves what the code decides alone, and tells you about everything else.

<sub>dryclean v2.1.0 with Claude Opus 5.5. [Every run](benchmarks/v2.1.0.md). Newer models do better on their own: with Opus 5.6, 1 of 3 plain runs changed answers. But all 3 deleted features that were [not connected yet](benchmarks/v3.0.0.md#features-that-were-not-connected-yet).</sub>

## Install

In Claude Code:

```
/plugin marketplace add Pacific-Feng/dryclean
/plugin install dryclean@dryclean
```

In Cursor, Codex, Gemini CLI and others:

```bash
npx skills add Pacific-Feng/dryclean -g
```

Then type `/dryclean`, or just say: *"This repo got bloated. Clean it up without changing what it does."*

## What it does, and what it leaves to you

| It does this | It tells you this, and you decide |
|---|---|
| Merges copies into one place, and keeps every small difference between them | **Security holes:** where, how someone could abuse it, and the fix |
| Removes layers that only pass things on | **Features nothing uses yet:** connect them or delete them? |
| Deletes spare parts nothing needs | **Improvements that would change an answer,** with the gain and the risk |
| Makes slow pages and imports run less work | **What it could not check** on your machine |

It works in small commits on a local branch. It never pushes or merges.

## Five files that look the same

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/spot-the-difference-dark.svg">
  <img src="assets/spot-the-difference-light.svg" width="788" alt="Before: 6 files, 596 lines (5 handlers and router.js). The handler files look alike, but orders allow 100 per page, products let editors create, invoices have a formula guard, and refunds have no id check. After: 1 file, 147 lines, with each of those differences in one table. 40,998 requests, old against new: byte-identical answers.">
</picture>

**The copy marked in red lets anyone read the API key.** `GET /refunds/..%2Fsecrets` returns it, without signing in.

Merge these five files in a hurry, and one of the differences is gone. dryclean put all of them in one table, sent 40,998 requests to the old and the new code, and got the same answers. Then it told the owner about the hole, instead of closing it without asking.

<sub>One v2.0.0 run, 11 minutes, $1.03. The app is [in this repo](evals/dryclean/bloated-api-security), so you can try it yourself.</sub>

## Four rules, one file

The whole skill is [one Markdown file](plugins/dryclean/skills/dryclean/SKILL.md). No scripts, no server, nothing that phones home. It stands on four rules:

1. **Change the structure, not the decisions.** Where code lives and how often it runs may change. What it decides may not: conditions, defaults, order, permissions, messages, and which features there are.
2. **Everything is written once, and every stop does something.** To add one more report, you write only what is different about it. A request passes no layer that just hands it on.
3. **The proof must not depend on what you thought of.** Scripts choose the test values, not the agent that wrote the change. "All the same" only counts if the check could have failed.
4. **One branch that behaves the same, and a report.** A difference that looks like an improvement goes into the report, not into the code.

## Every version fixed what the last one got wrong

| What went wrong | What dryclean does now |
|---|---|
| **v2.1.0** turned "skip below 50" into "keep 50 or more". That is the same, until an average is not a number. [A page came out empty](examples/where-dryclean-got-it-wrong.md), and the report said that nothing had changed. | The agent no longer picks the test values. A loop puts every odd value into every stored field. We gave that broken app to a check that v3 had written: it found the empty page. |
| **v2.1.0** was a rule book: 8 files, 15,800 words, a rule for every case we had met. | v3 is one file with 3,000 words. It says why, and the agent works out the case. |
| **v2.1.0** deleted finished features, because nothing called them yet: all 7 in our test apps. | A spare part goes. A feature stays, connected or not, and the report asks you. In our test, v3 kept all 7. |
| **While we built v3,** a check wrote down answer after answer, and every one of them was "not signed in". It had checked nothing. | A match counts only if the check got through to the code that changed. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/features-kept-dark.svg">
  <img src="assets/features-kept-light.svg" width="638" alt="Seven finished features in our test apps that nothing called yet: calendar export, voucher rules, TSV import, mainframe export, coupon page, day report and mileage rate. v2.1.0 deleted all seven. v3.0.0 kept all seven and asked.">
</picture>

## The numbers

Five test apps with Claude Opus 5.6, one run each:

| | v2.1.0 | v3.0.0 |
|---|---|---|
| Changed answers, of 9,017 compared | 41 | **0** |
| Unconnected features kept | 0 of 7 | **7 of 7** |
| Planted security holes reported | 25 of 25 | 25 of 25 |
| Slowest pages and imports | 12 to 106 times faster | 14 to 130 times faster |
| Lines removed, average per run | **359** | 252 |
| Cost and time, average per run | $2.39, 17 min | **$2.02, 11 min** |

v2.1.0 makes the code shorter, partly because it deletes too much. Without dryclean, a run costs about $0.65 less than with v3, and is just as fast in the end. [Every run, and what went wrong](benchmarks/v3.0.0.md).

<details>
<summary>dryclean against just asking (v2.1.0, 22 runs each)</summary>

Same prompt, same model (Claude Opus 5.5):

| | Just asking | With dryclean |
|---|---|---|
| Runs that changed answers, told not to | 9 of 12 | **1 of 12** |
| Runs that changed answers, short prompt that didn't say | 3 of 6 | **0 of 6** |
| Planted security holes reported | 81 of 92 | **90 of 92** |
| Slowest pages and imports | **14 to 85 times faster** | 12 to 69 times faster |
| Lines removed, average per run: TypeScript / PHP / Node / Python | 183 / 141 / 127 / **647** | **245 / 238 / 133** / 543 |
| Cost per run, detailed / short prompt | **$2.33 / $1.53** | $2.80 / $2.73 |

Just asking is cheaper, and the result is about as fast. What you pay for is the answer to "what else did it change?". [Method and every run](benchmarks/v2.1.0.md).

</details>

## What we tested it on

The test apps are our own and not public, because they contain working security holes. This is what they are:

| App | How it is built | What is wrong with it |
|---|---|---|
| Evening school | TypeScript on plain Node, SQLite. Routes, a service layer, server-made certificates | Three copies of the same route file, a query per row, SQL from the address bar |
| Sports hall | PHP without a framework, JSON files, HTML templates | Sign-in, role and form checks copied into 36 places, tables read again for every row |
| Warehouse | Python command line with a menu, SQLite, CSV and XML imports | Four importers that are nearly the same, a commit per row |
| Shop back office | Node JSON API, JSON files, webhooks | A handler per list, files read again for every order |
| Vehicle depot | Node JSON API, JSON files, reports | The same response code in every handler, files read again for every row |

**A real one:** a production finance API in Laravel 11, about 21,600 lines, with MySQL, Redis, scheduled jobs and billing. The first version of this skill made its dashboard 6.4 times faster and removed 445 lines of code, and all 194 tests passed at each of its 19 commits. The plain agent made it 1.05 times faster, added 95 lines, and changed what the API returns in three places. <sub>v1.0, one run each, similar but not identical prompts. [Method and limits](benchmarks/2026-12-17-real-app.md).</sub>

## Try it yourself

These are public, so you can repeat them and compare:

- **[16 small projects in this repo](evals/dryclean)**, each with a trap: a copy that lost its security check, a file that is only loaded by name, a test database that is really the live one.
- **Three open-source projects** at a fixed commit: [mswjs/serve](https://github.com/mswjs/serve/tree/42c41125e1b41db8252b15d5e0ef7b5102e1d6bb), [pappasam/toml-sort](https://github.com/pappasam/toml-sort/tree/bb0722c5b9b3f8ca3a7398bb3dcb9b7c26163c16) and [syntaqx/serve](https://github.com/syntaqx/serve/tree/f051dccf798790372dc0245e9532aab33682a2f2). With v3.0.0 all three got a little shorter, and their original tests still pass.

Your result will differ a little from ours, because an agent never works the same way twice. The behavior should not.

## When it goes wrong

It can. **Review the diff before you merge**, as you would for a colleague.

- **1 of 12 is not 0 of 12.** [This is what the one mistake looked like](examples/where-dryclean-got-it-wrong.md), with the code before and after.
- **The sample is small.** The v3 numbers are one run per app with one model. The comparison with just asking has 22 runs on each side, but with v2.1.0.
- **It is not a security audit.** It reports what it sees while it works.
- **Batch jobs that share data with other programs** need a look by hand. A version we did not release [overwrote data](benchmarks/v2.1.0.md#a-candidate-that-lost-data) that another program had just saved.
- **We measured it in Claude Code.** It installs into other agents, but we have not tested the results there.
- **For a throwaway script, just ask your agent.** It is cheaper.

Found a case where dryclean changed behavior without asking? Please [open an issue](https://github.com/Pacific-Feng/dryclean/issues). It will be the next row in the table above.

## Other agents

`npx skills add` finds the agents on your machine, including Cursor, Codex, Gemini CLI, GitHub Copilot, Windsurf, Cline and [many more](https://github.com/vercel-labs/skills/blob/main/docs/agents.md). With `-g` it installs for all your projects, without it only for the current one.

No Node? Copy `plugins/dryclean/skills/dryclean` into your agent's skills folder, or load [`AGENTS.md`](AGENTS.md) for a cleanup session.

Upgrading from code-barber (v1.0.1 or older)? Remove it with `/plugin uninstall code-barber@code-barber`, then install dryclean. If [Ponytail](https://github.com/DietrichGebert/ponytail) stops your agent from writing too much code, dryclean cleans up what is already there.

## License

[MIT](LICENSE)
