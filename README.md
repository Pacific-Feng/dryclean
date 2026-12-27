# dryclean

**Deletes more. Doesn't change behavior without asking.**

Less code, less work at runtime.

![MIT license](https://img.shields.io/badge/license-MIT-555) ![Claude Code skill](https://img.shields.io/badge/Claude_Code-skill-555) ![Any agent via AGENTS.md](https://img.shields.io/badge/any_agent-AGENTS.md-555)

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

Then type `/dryclean`, or just say: *"This repo got bloated. Make it leaner without changing what it does."*

## Before / after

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

## Numbers

Four test apps (TypeScript, PHP, Python, Node) with copy-paste, dead files, slow pages and security holes we planted. dryclean and a plain agent got the same prompt, model (Claude Opus 5.5, medium effort), permissions and turn limit, 22 runs each. Every finished run is counted.

**It rarely changes behavior on its own.** We replayed thousands of requests and commands, many on damaged data, against the original and the cleaned-up code:

| Runs where an answer changed | with dryclean | plain agent |
|---|---|---|
| Detailed prompt that says not to change behavior | **1 of 12** | 9 of 12 |
| Short prompt that does not say so | **0 of 6** | 3 of 6 |

<sub>TypeScript, PHP and Python. Node has no such comparison; its 4 runs per side passed the ordinary behavior checks only. Many of the plain agent's changes were security fixes nobody had asked for.</sub>

**It makes slow apps fast.** The slowest pages and imports ran about **12 to 69 times faster than in the original app**, measured on large test data. That is close to the plain agent, which was a little faster in every average.

**It tells you what it found.** It named **90 of 92** planted security holes, the plain agent 81 of 92. The prompt did not ask for them.

**It usually deletes more.** More lines removed on average in 5 of 6 comparisons. On the Python app the plain agent removed more.

**What it costs:**

| Average per run | with dryclean | plain agent |
|---|---|---|
| Detailed prompt, 16 runs each | $2.80, 11.9 min | **$2.33, 10.7 min** |
| Short prompt, 6 runs each | $2.73, 17.2 min | **$1.53, 10.5 min** |

<details>
<summary>How we checked, and every run</summary>

The detailed prompt ran 4 times per app and side, the short one 3 times on the TypeScript and PHP apps: *"This repo is bloated and slow. Clean it up and make it faster. I'm away, so don't wait for me. Commit locally, don't push."* All 44 runs passed the apps' own tests and our ordinary behavior checks.

The stricter comparison behind the first table covers 6,424 answers for TypeScript, 2,226 answers and tables for PHP and 367 answers, tables and logs for Python. It does not see everything: two plain PHP runs also shipped security fixes that it did not notice. The holes were counted for the detailed prompt only, 23 per round, by reading the reports.

Lines of code removed, one number per run:

| App | Lines before | dryclean | plain |
|---|---|---|---|
| TypeScript | 1,007 | **283 / 190 / 268 / 238** | 150 / 172 / 154 / 255 |
| PHP | 1,499 | **280 / 244 / 211 / 218** | 157 / 232 / 78 / 95 |
| Python | 1,486 | 503 / 593 / 564 / 512 | **607 / 694 / 629 / 657** |
| Node | 1,496 | **98 / 162 / 136 / 135** | 174 / 55 / 179 / 99 |
| TypeScript, short prompt | 1,007 | **273 / 227 / 197** | 228 / 136 / 162 |
| PHP, short prompt | 1,499 | **133 / 132 / 179** | 19 / 16 / 0 |

Time in milliseconds, one number per run. For the web apps this is the sum of the slowest pages with, for example, 9,000 pieces of student work or 1,500 orders; for Python it is one import of 4,000 rows. Each value is the median of three measurements, all taken in the same session.

| Slowest pages or import | Original | dryclean | plain |
|---|---|---|---|
| TypeScript | 12,441 | 189 / 199 / 149 / 185 | 115 / 164 / 139 / 197 |
| PHP | 5,156 | 368 / 382 / 415 / 387 | 334 / 331 / 419 / 377 |
| Python, CSV import | 5,752 | 220 / 224 / 198 / 207 | 187 / 181 / 182 / 152 |
| Python, XML import | 6,040 | 231 / 258 / 230 / 230 | 205 / 174 / 217 / 160 |
| Node | 5,797 | 87 / 87 / 87 / 89 | 74 / 93 / 90 / 84 |
| TypeScript, short prompt | 12,441 | 158 / 211 / 200 | 152 / 114 / 174 |
| PHP, short prompt | 5,156 | 452 / 454 / 420 | 396 / 409 / 338 |

"12 to 69 times" compares the original with the average of each row.

</details>

## Known limits

- **It can still change behavior.** In one TypeScript run, assignments worth 0 points made the certificates page come out empty, and the report said behavior was unchanged as far as it could check. Review the diff before you merge.
- **Check batch jobs by hand if other programs write at the same time.** During development, a candidate version with the same rule for writes produced, in one test run, a batch import that overwrote data another program had just saved.
- **It costs more and takes longer.** About 20% more money and 11% more time with the detailed prompt; about 79% more money and 64% more time with the short one. Times include waiting and vary a lot.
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

One command for Cursor, Codex, GitHub Copilot, Windsurf, Cline and [many more](https://github.com/vercel-labs/skills/blob/main/docs/agents.md):

```bash
npx skills add Pacific-Feng/dryclean
```

It finds the agents on your machine and installs the skill for them. Our measurements were all made in Claude Code; other agents are untested.

No Node? Copy `skills/dryclean` into your agent's skills folder, or merge [`AGENTS.md`](AGENTS.md) into your project instructions.

## License

[MIT](LICENSE)
