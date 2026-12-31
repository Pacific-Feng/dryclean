# dryclean

**Clean up the codebase you already have. Don't change what it does without asking.**

![MIT license](https://img.shields.io/badge/license-MIT-555) ![Claude Code plugin](https://img.shields.io/badge/Claude_Code-plugin-555) ![Any agent via SKILL.md](https://img.shields.io/badge/Cursor_%C2%B7_Codex_%C2%B7_Gemini_CLI-SKILL.md-555)

[Ponytail](https://github.com/DietrichGebert/ponytail) stops your coding agent from writing too much *new* code. **dryclean fixes the code that is already there:** the repo after a year of quick features, five copy-pasted handlers that drifted apart, pass-through layers, and pages that hit the database once per row.

Ask a plain coding agent to clean up an app *"and keep it working exactly as it does"*, and it often makes decisions nobody asked for. With Claude Opus 5.5, responses changed in **9 of 12 runs** (`1 of 12` with dryclean v2.1.0). With Claude Opus 5.6, responses changed in **1 of 3 plain runs** (760 answers, when it closed a SQL injection hole along the way and noted it in its report), and **all 3 plain runs deleted finished features** that were not wired up yet.

Other programs may depend on the old responses, and an unconnected feature may be someone's next release. **dryclean** rebuilds how the code is put together, checks old against new across script-chosen edge cases, and puts security holes and trade-offs in a numbered report for your call.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/v3-scoreboard-dark.svg">
  <img src="assets/v3-scoreboard-light.svg" width="788" alt="The same 3 apps with Claude Opus 5.6, one run each, 9,017 answers compared. Just asking Claude with a detailed prompt: 760 answers changed (in 1 of 3 runs, by closing a security hole), 0 of 4 unwired features kept, slowest parts 22 to 141 times faster, $1.45 and 10.3 minutes on average. Typing only /dryclean: 0 answers changed, 4 of 4 unwired features kept, slowest parts 22 to 89 times faster, $2.29 and 13.3 minutes. On a real 23,000-line app: 2,096 lines fewer, 42% fewer repeated lines, 368 of 368 requests the same.">
</picture>

<sub>On the left we described in detail what we wanted and what must not change. On the right we typed one word. [Prompts and numbers](#the-numbers-and-what-the-extra-085-buys) · [v3.0.0 benchmark](benchmarks/v3.0.0.md) · [44 runs with v2.1.0](benchmarks/v2.1.0.md) · [16 public test projects](evals/dryclean)</sub>

## Install

Free, pure Markdown, no server, nothing that phones home.

In **Claude Code**:

```
/plugin install dryclean --marketplace Pacific-Feng/dryclean
```

<sub>Claude Code before 2.1.275: run `/plugin marketplace add Pacific-Feng/dryclean`, then `/plugin install dryclean@dryclean`.</sub>

In **Cursor, Codex, Gemini CLI, GitHub Copilot, Windsurf, Cline** and [others](https://github.com/vercel-labs/skills/blob/main/docs/agents.md):

```bash
npx skills add Pacific-Feng/dryclean -g
```

Then type `/dryclean`, or ask in your own words: *"This repo got bloated. Clean it up without changing what it does."*

## What dryclean did to five copy-pasted files

A small shop API had one file for each list: users, orders, products, invoices and refunds. They were copies of each other. But over time, three of them had picked up a rule of their own (blue), and one had a security hole (red).

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/spot-the-difference-dark.svg">
  <img src="assets/spot-the-difference-light.svg" width="788" alt="Before: 6 files, 596 lines (5 handlers and router.js). The handler files look alike, but orders allow 100 per page, products let editors create, invoices have a formula guard, and refunds have no id check. After dryclean: 2 files, 143 lines (handlers.js and router.js), with each of those differences in one table. 53,504 requests, old against new: byte-identical answers. The hole in refunds was there before; it is kept as it was and reported with its fix.">
</picture>

- **No rule got lost.** The five copies became one file with a table: one row per list, and in it what is special about that list. To add a sixth list, you add a row.
- **The app answers the same.** We sent 53,504 requests to the old and the new code, and both gave the same answers, byte for byte.
- **The hole is still there, on purpose.** `GET /refunds/..%2Fsecrets` gives anyone the API key. Closing it changes what the app answers, and that is your decision. So dryclean leaves it, puts it at the top of its report, and says how to close it: delete `{ checkId: false }`.

<sub>One run with v3, 12 minutes, $0.62. It used the wording just before the release; the rules for changing code are the same. The project is [in this repo](evals/dryclean/bloated-api-security), so you can try it yourself.</sub>

## What a run feels like

You type `/dryclean`. It first looks at your project and at what this machine has, without changing anything. If it needs something from you, it asks **once**, all in one message, and waits. Then it works through on its own, and at the end you get a numbered list of what it found but did not change.

An example, made up, on a small shop with a MySQL database:

```text
You:       /dryclean

dryclean:  Before I start, I need three answers:

           1. Where should the result go? You have changes here that are not committed,
              so I would work in a separate copy: ../shop-dryclean   (default: yes)

           2. Which versions does the live site run? The project does not say. Please run
              these there and paste the result:
                  mysql -V
                  node -v
              I then test with the same versions, on this machine only, with made-up
              data.   (default: the closest versions, and the report says so)

           3. The node_modules folder is missing, and without it the app does not start.
              Please choose:
                - download: I install the exact versions from your package-lock.json,
                  only in the copy
                - added: you install it yourself and tell me
                - skip: the report lists what could not be checked

You:       1 yes. 2: MySQL 8.0.36, Node v20.18.0. 3 download.

           (dryclean now works on its own. It saves the old version's answers,
            merges the copies, and compares the old and the new version.)

dryclean:  Done. 1,840 → 1,390 lines, repeated lines 620 → 180, no answer changed.
           One command takes the result over, one takes it back out.

           Found, but not changed:
             1. Security: anyone can read other files through GET /refunds/:id
             2. Security: a customer can make themselves admin in POST /account
             3. Not connected yet: the coupon page. Connect it or delete it?

           Tell me which numbers to fix, for example "fix 1 2".
           Full report: ../dryclean-report.md

You:       fix 1 2

dryclean:  Fixed 1 and 2, one commit each. Both attacks worked on the old version and
           fail on the new one. All other answers are the same as before.
```

If nothing is missing and everything is committed, it asks nothing and starts on a new local branch.

| What dryclean changes on your local branch | What it leaves in the report for your call |
|---|---|
| Merges copies into one place and keeps every small difference | **Security holes:** where, how it is abused, and the exact fix |
| Removes layers that only pass data along | **Features nothing calls yet:** connect them or delete them? |
| Deletes unused helpers and replaced parts (in their own commit) | **Changes that would alter answers or data freshness,** with gain and risk |
| Cuts repeated queries, file reads, and per-row loop work | **What could not be checked** on your machine |

It works on a new local branch (or in a separate copy outside the folder if you have unsaved edits or an auto-upload/deploy hook), checks what tests connect to before running them so nothing live is edited, tested, or written to, and never pushes or merges.

## After it finishes: take it over, then clean up

Until you take the result over, your main branch (or your original folder, if dryclean worked in a copy) stays unchanged, also after `fix 1 2`. So pick your fixes first, read the report and the changes, and then take everything over in one go.

How you do that depends on where dryclean worked. The report says which one it was, and gives the exact names and paths.

| | On a new branch | In a separate copy |
|---|---|---|
| **When** | Everything was committed, and nothing uploads or deploys by itself | No git, uncommitted changes, or an automatic upload or deploy |
| **Take it over** | `git switch main`<br>`git merge --no-ff --no-edit dryclean` | Run the apply command from the report, for example:<br>`node ../dryclean-apply/apply.js`<br>It saves a backup first. If you have edited the same places meanwhile, it stops and changes nothing. |
| **Take it back out** | Before the merge: just don't merge.<br>Right after it: `git revert --no-edit -m 1 HEAD` | Run the undo command from the report, for example:<br>`node ../dryclean-apply/undo.js`<br>Your later edits stay. |

dryclean writes the apply and undo commands for your project, so their names and paths can differ. Copy them from the report.

If saving in your project uploads or deploys something, taking the result over can put it live.

**Then clean up.** dryclean keeps its files, so that it can check further fixes. Once your app runs well and you want no more fixes, delete:

1. **The test tools:** the scripts, the saved answers, and what it downloaded. This is usually the biggest part, about 1 GB for the app below. The report says where they are.
2. **The branch** (`git branch -d dryclean`) **or the separate copy.**
3. **The report and the folder with the apply and undo commands.** Delete these last: the backup is in there, and without them you cannot undo with one command.

## On a real app with 23,000 lines

A private web app: Node.js with MySQL, plain JavaScript pages, and one small test script. We typed `/dryclean` and answered its one message.

- **Smaller:** 2,096 lines fewer (`23,005 → 20,909`), and 42% fewer repeated lines (`5,281 → 3,056`).
- **Same behavior, checked by us:** we sent 368 requests to the old and the new version, and all answers were the same. Of 295 steps in a real browser, 2 differed: a page that loaded the same list twice in a row now loads it once.
- **Time and cost:** 47 minutes, 22 of them waiting for downloads and comparisons, and about $12.
- **Then we let it fix two security holes.** Its report ended with a numbered list of problems it had found but not touched. We answered `fix 1 2`, so it fixed number 1 and number 2 on that list: 9 minutes, about $1.70, one commit each. We attacked hole 1 ourselves: it worked on the old version and failed on the new one. For hole 2 we only read the change. The 368 requests still gave the same answers.

[Details](benchmarks/v3.0.0.md#a-real-app-with-23000-lines)

## Four releases: every version fixed what the last one got wrong

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/evolution-dark.svg">
  <img src="assets/evolution-light.svg" width="788" alt="Four releases. v1.0 (7 files, 6,800 words): breaks a line on purpose to see that the tests notice. v2.0 (8 files, 15,500 words): 151 of 152 checks passed on 16 test projects. v2.1 (8 files, 15,800 words): 22 runs against 22 plain runs, 1 of 12 against 9 of 12 changed answers, but it deleted all 7 unwired features. v3.0 (1 file, 3,700 words): 0 of 9,017 answers changed, 7 of 7 unwired features kept. From v2.1 to v3.0: changed answers 41 to 0, unwired features kept 0 of 7 to 7 of 7, slowest parts 12-106 times to 14-130 times faster, 15,800 to 3,700 words.">
</picture>

| What went wrong in earlier tests | What dryclean does now (v3.0.0) |
|---|---|
| **v1.0 testing** hit a worktree whose Composer autoloader loaded the untouched original checkout. Every test stayed green without running the edited code. | It breaks one covered line on purpose first and watches each check fail before trusting a green result. |
| **v2.1.0** turned `"skip below 50"` into `"keep 50 or more"`. When `0 / 0` produced `NaN`, [a certificates page came out empty](examples/where-dryclean-got-it-wrong.md), and the agent's own check missed it because it invented clean test numbers. | The agent no longer picks test values. A script loops over every stored and input field with `null`, empty, `0`, numbers as text, long strings, missing references, and every keyboard punctuation mark. Pointed at that broken app, v3's check found the empty page. |
| **v2.1.0** grew into an 8-file, 15,800-word rulebook and deleted all 7 finished features in our test apps that nothing called yet. | v3 is [one file of 3,700 words](plugins/dryclean/skills/dryclean/SKILL.md) built on four rules: **change the structure, not the decisions**. Generic spare parts go; standalone features stay and are asked about (**7 of 7 kept**). |
| **During v3 development,** a comparison script got `"not signed in"` on every request and had checked nothing. | A match counts only when requests actually reach the code that changed. |

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/features-kept-dark.svg">
  <img src="assets/features-kept-light.svg" width="638" alt="Seven finished features in our test apps that nothing called yet: calendar export, voucher rules, TSV import, mainframe export, coupon page, day report and mileage rate. v2.1.0 deleted all seven. v3.0.0 kept all seven and asked.">
</picture>

<sub>v1.0 was also tested on a real app, a production Laravel API with 21,600 lines: [6.4 times faster dashboard, 445 lines fewer](benchmarks/2026-12-17-real-app.md). That was the first version with other instructions, so it shows where dryclean comes from, not what v3 does.</sub>

## The numbers, and what the extra ~$0.85 buys

We wrote three messy apps for this test: a school course API (TypeScript), a sports hall booking site (PHP) and a warehouse tool (Python). Copy-paste, slow pages and security holes are built in. The apps are not published; to try dryclean yourself, use the [public projects](#try-it-yourself).

Claude Opus 5.6 cleaned up each app once per side, and we compared 9,017 answers of the old and the new version.

**What we typed**

- **Just asking:** a detailed prompt for each app, for example: *"The course API works, but it has become slow [...] It has also picked up a lot of copy-paste [...] Please make it properly fast and slim the code down, without changing how it behaves. The learning app and the office tools depend on it, so responses, status codes, CSV files and the database have to stay the same. [...]"*
- **With dryclean:** `/dryclean`, and nothing else.

| | Just asking, detailed prompt | Only `/dryclean` |
|---|---|---|
| Answers changed | 760 of 9,017 *(in 1 of 3 runs)* | **0 of 9,017** |
| Finished features kept that nothing uses yet | 0 of 4 | **4 of 4** |
| Planted security holes reported | 17 of 17 | 17 of 17 |
| Repeated lines left, all three apps (of 1,867) | 616 | **532** |
| Per app: TypeScript (of 365) / PHP (of 585) / Python (of 917) | **64** / 321 / **231** | 77 / **163** / 292 |
| Slowest pages and imports | **22 to 141 times faster** | 22 to 89 times faster |
| Cost and time, average per app | **$1.45, 10.3 min** | $2.29, 13.3 min |

**What do you get for about $0.85 and 3 minutes more?** You don't have to write a long prompt. Fewer repeated lines were left in total (532 against 616), no answer changed, and all four finished features are still there. Just asking is cheaper, and the app gets about as fast or faster. But it made decisions for the owner: it deleted four finished features, and it closed a security hole in a way that changed 760 answers (its report said so). dryclean spends the difference on asking the old and the new version the same questions, thousands of them, with odd values picked by a script. And it leaves those decisions to you.

<details>
<summary>v2.1.0 against v3.0.0: five apps, the same detailed prompt for both</summary>

<br>

Here dryclean was installed, and both versions got the detailed prompt from above. `/dryclean` was not typed; Claude started the skill by itself.

| Claude Opus 5.6, one run per app | v2.1.0 | v3.0.0 |
|---|---|---|
| Answers changed, of 9,017 (TypeScript, PHP, Python) | 41 | **0** |
| Finished features kept that nothing uses yet | 0 of 7 | **7 of 7** |
| Planted security holes reported | 25 of 25 | 25 of 25 |
| Slowest pages and imports (4 apps, JavaScript not timed) | 12 to 106 times faster | 14 to 130 times faster |
| Repeated lines removed, average per app | **421** | 402 |
| Lines removed, average per app | **359** | 252 |
| Cost and time, average per app | $2.39, 17.1 min | **$2.02, 11.2 min** |

v2.1.0 removed more lines. About a quarter of that difference is the seven features it should not have deleted.

These v3 runs used the wording before we rewrote how it asks, works in rounds and reports. The rules for changing code stayed word for word the same. The table above and the 23,000-line app show the new wording. [Every run](benchmarks/v3.0.0.md).

</details>

<details>
<summary>44-run multi-run comparison: dryclean vs. just asking (v2.1.0, 22 runs each on Opus 5.5)</summary>

<br>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/what-changed-dark.svg">
  <img src="assets/what-changed-light.svg" width="638" alt="Each box is one run. Just asking Claude: 9 of 12 runs changed the app's answers, namely 4 of 4 on the TypeScript app, 1 of 4 on PHP and 4 of 4 on Python. With dryclean: 1 of 12, on the TypeScript app.">
</picture>

| 22 runs per side, Claude Opus 5.5 | Just asking | With dryclean (v2.1.0) |
|---|---|---|
| Runs that changed answers, told not to | 9 of 12 | **1 of 12** |
| Runs that changed answers, short casual prompt | 3 of 6 | **0 of 6** |
| Planted security holes reported | 81 of 92 | **90 of 92** |
| Slowest pages and imports | **14× to 85× faster** | 12× to 69× faster |
| Lines removed (detailed: TS / PHP / Node / Python) | 183 / 141 / 127 / **647** | **245 / 238 / 133** / 543 |
| Lines removed (short prompt: TS / PHP) | 175 / 12 | **232 / 148** |
| Cost per run (detailed / short prompt) | **$2.33 / $1.53** | $2.80 / $2.73 |

[Side-by-side example of an unasked behavior change](examples/unasked-behavior-change.md) · [Full method and all 44 runs](benchmarks/v2.1.0.md).

</details>

## Try it yourself

The five test apps behind our numbers are our own private test set. To try dryclean yourself, use these public projects:

- **[16 small projects with traps](evals/dryclean), with instructions:** path traversal in one of five handlers, stale `dist/` builds, one-cent float-order differences, dirty git trees, React UI checks, and live/remote DB traps (`151/152` checks passed in v2.0).
- **Three open-source projects at fixed commits:** [`mswjs/serve`](https://github.com/mswjs/serve/tree/42c41125e1b41db8252b15d5e0ef7b5102e1d6bb), [`pappasam/toml-sort`](https://github.com/pappasam/toml-sort/tree/bb0722c5b9b3f8ca3a7398bb3dcb9b7c26163c16), and [`syntaqx/serve`](https://github.com/syntaqx/serve/tree/f051dccf798790372dc0245e9532aab33682a2f2). With v3.0.0 all three got shorter, and each project's untouched original test files still pass against the cleaned source.

## Known limits

**Read the report and look through the changes before you merge**, as you would with a colleague's work.

- **For a small throwaway script, don't bother.** Just ask your agent. The checks pay off when other people or programs depend on the code.
- **Your app may get shorter, but not faster.** The big gains come from code that asks the database or reads a file again for every single row. The 23,000-line app hardly did that, so it only got shorter.
- **Your numbers will differ from ours.** The v3 numbers are one run per app. A second run on the same app can easily cost 20% more or less, and remove more or fewer lines. For many runs per app, see [v2.1.0](benchmarks/v2.1.0.md).
- **Broken data files can behave differently.** In one test app, a damaged data file used to crash the server. After the cleanup, the server answers with an error message instead.
- **Look at the list of deleted parts.** dryclean deletes helpers that nothing uses. In one of our trial runs, such a helper held a mileage rate that was written down nowhere else. The report lists everything that was deleted.
- **Test imports by hand if other programs write to the same database.** In our Python test app, the import used to save after every row. To make it fast, dryclean now saves once at the end, so other programs have to wait until it is done. A version we never released even [overwrote data that another program had just saved](benchmarks/v2.1.0.md#a-candidate-that-lost-data).
- **It is not a security audit.** It reports the holes it comes across while cleaning up. It can miss some.
- **We measured it only in Claude Code.** It installs into other agents, but we have no numbers for them.

Found an unasked behavior change? Please [open an issue](https://github.com/Pacific-Feng/dryclean/issues).

## Other agents

- **With Node.js:** `npx skills add Pacific-Feng/dryclean -g` installs dryclean for every supported agent on your machine (Cursor, Codex, Gemini CLI, GitHub Copilot, Windsurf, Cline, and others). Leave off `-g` to install it only in the current project.
- **Without Node.js:** copy [`plugins/dryclean/skills/dryclean`](plugins/dryclean/skills/dryclean) into your agent's skills folder, or load [`AGENTS.md`](AGENTS.md) directly.

## License

[MIT](LICENSE)
