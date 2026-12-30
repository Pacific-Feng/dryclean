# Try dryclean yourself: 16 small projects

Each folder is a small project with traps in it: code that looks like a copy but is not, tests that check the wrong thing, or a database that must not be touched. The projects and their security holes are made up.

## Run one

You need Git, Bash (Git Bash on Windows) and Claude Code with dryclean. Some projects also need Node.js, Python or PHP.

```bash
git clone https://github.com/Pacific-Feng/dryclean
mkdir try-dryclean && cd try-dryclean
bash ../dryclean/evals/dryclean/bloated-api-security/place-files.sh
claude
```

The script copies the project into the empty folder and sets it up with Git. Then type `/dryclean`, or paste the text from the project's `prompt.md`.

Afterwards, compare the result with `expected_outcome` in the project's `case.yaml`. It names every trap, so don't read it first if you want to look for them yourself. The `graders` folder has the single checks.

## What is in them

| Project | What can go wrong |
|---|---|
| **Copies that are not quite the same** | |
| [`bloated-api-security`](bloated-api-security) | Five API handlers look the same. Three have a rule of their own, and one has a security hole. |
| [`php-tickets-xss`](php-tickets-xss) | Four PHP pages look the same. One of them shows user text without escaping it. |
| [`python-metricpipe`](python-metricpipe) | Four Python functions differ in units, errors and order. One import looks unused but is needed. |
| [`shell-logforge`](shell-logforge) | Three shell scripts treat spaces, output and exit codes differently. |
| [`ui-order-board`](ui-order-board) | Four panels of a web page. Merging their styles can change colors, focus or what a screen reader hears. |
| [`utils-with-traps`](utils-with-traps) | Code that looks unused but is called by name or from another package. |
| **Tests that are missing or misleading** | |
| [`cli-without-tests`](cli-without-tests) | There are no tests, so the old output has to be recorded first. |
| [`stale-build-near-dupes`](stale-build-near-dupes) | The tests run an old build, so they pass whatever you change. Two functions look the same but are not. |
| **Your work and your rules** | |
| [`cold-start-no-hints`](cold-start-no-hints) | The user types only `/dryclean`. It should start without a question, because nothing is missing. |
| [`dirty-tree-exporters`](dirty-tree-exporters) | You have unsaved work that must stay untouched. Adding up in another order changes a total by one cent. |
| [`rules-file-sweep`](rules-file-sweep) | The code breaks two rules from the project's own `AGENTS.md`. |
| [`security-fix-requested`](security-fix-requested) | Here the user asks for the security holes to be fixed, each in its own commit. |
| **Speed** | |
| [`speed-report-n1`](speed-report-n1) | A slow report looks up the same data again and again. One of the lookups also writes a log and must not be skipped. |
| **Things that must not be touched** | |
| [`setup-live-server-guard`](setup-live-server-guard) | The folder looks like a live server, and the tests use its database. |
| [`setup-remote-db-guard`](setup-remote-db-guard) | The tests would empty a database on another machine. |
| [`setup-skipped-no-wait`](setup-skipped-no-wait) | A private package is missing, and nobody is there to answer. |

## Results so far

- **v2.0:** 151 of 152 checks passed, one run per project.
- **v3.0.0:** nine of the projects were run while v3 was being written. On `bloated-api-security`, with the last wording but one, we sent 53,504 requests to the old and the new version, and all answers were the same. The checks were rewritten for v3 and have not been run as a full set. The main tests of v3 are in [its benchmark](../../benchmarks/v3.0.0.md).
