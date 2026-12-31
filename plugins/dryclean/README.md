# dryclean

**Clean up the codebase you already have. Don't change what it does without asking.**

dryclean merges drifted copy-paste, deletes dead weight, flattens pass-through layers, and removes repeated runtime work, while checking with script-chosen edge cases that your app still gives the same answers.

## Install

```
/plugin install dryclean --marketplace Pacific-Feng/dryclean
```

<sub>Older Claude Code (before 2.1.275)? Run `/plugin marketplace add Pacific-Feng/dryclean` first, then `/plugin install dryclean@dryclean`.</sub>

## Try it

Type `/dryclean`, or ask in your own words:

- *"This repo got bloated and slow. Clean it up without changing what it does."*
- *"These five handlers are copies of each other. Merge them, but keep every difference between them."*
- *"The import and reports pages are slow. Speed them up and remove dead code; responses must stay identical."*
- *"Don't edit anything. Show me what you would clean up and any security holes you find."*

## How a run works

1. **Asks at most once, up front.** If an isolated copy, database version, or missing dependency needs your choice, it sends one short message before editing anything.
2. **Works unattended in rounds.** It breaks one line on purpose first to make sure your tests actually fail, runs a temporary script with odd values (`0`, `null`, wrong types, punctuation) against old and new copies, and commits locally (or works in an outside copy if you have unsaved edits or auto-deploy hooks). It tells Claude to check what tests connect to so nothing live is changed, and never to push or merge.
3. **Leaves product and security decisions to you.** Security holes, improvements that would change an answer, and unwired features are numbered at the end. Answer with the numbers you want fixed, for example `fix 1 2`, and each one gets its own commit.
4. **You take the result over.** Merge the branch, or run the apply command from the report if it worked in a separate copy. Your main branch or original folder is unchanged until then. When everything runs well, delete the branch or copy, the test tools and the report. [Step by step](https://github.com/Pacific-Feng/dryclean#after-it-finishes-take-it-over-then-clean-up)

The plugin is one Markdown file (`SKILL.md`). It runs no servers and sends no telemetry.

## What to expect

- **Typing only `/dryclean`, on three test apps with Claude Opus 5.6:** none of 9,017 answers changed, all 4 finished features that nothing uses yet were kept, and the slowest parts got 22 to 89 times faster. On average $2.29 and 13 minutes per app. Claude with a detailed prompt and without dryclean: 760 answers changed (in 1 of 3 runs, by closing a security hole), all 4 features deleted, 22 to 141 times faster, $1.45 and 10 minutes.
- **On a real app with 23,000 lines (Node.js, MySQL):** 2,096 lines fewer, 42% fewer repeated lines, and the same answers to all 368 requests we sent. 47 minutes, about $12. Then we answered `fix 1 2`, and it fixed the first two security holes on its list in 9 minutes.

One run each. Your numbers will differ.

**Review the report and diff before merging.** Check the deleted list for rules inside unused helpers, and review batch jobs sharing a database with concurrent writers.

## If something goes wrong

- **Behavior changed:** revert that local commit (or run the verified undo command), and please [open an issue](https://github.com/Pacific-Feng/dryclean/issues).
- **Something was not checked locally:** the report names every path your machine could not run.
- **Scope control:** point it at one folder (`/dryclean src/api`) for a smaller run.

[Privacy](PRIVACY.md): the author collects no data. · [Full README, charts, and benchmarks](https://github.com/Pacific-Feng/dryclean)
