# dryclean

**Deletes more. Doesn't change behavior without asking.**

dryclean is a skill that cleans up the code you already have. It merges copy-paste, removes dead code, speeds up slow paths, and checks that the app still gives the same answers.

## Try it

Type `/dryclean`, or ask in your own words:

- *"This repo got bloated. Make it leaner without changing what it does."*
- *"These five handlers are copies of each other. Merge them, but keep every difference between them."*
- *"The import and the reports page are slow. Speed them up and remove dead code. Responses must stay the same."*
- *"Don't edit anything. Show me what you would clean up, and any security holes you find."*

## What it does on your machine

- It reads the code in the folder you point it at, and edits it in small local commits you can review or revert.
- It runs your project's own tests, build and linter. Where tests are thin, it writes a temporary script outside the repository to compare the app before and after a change.
- If a tool or dependency needed for those checks is missing, it asks before installing anything.
- It never pushes or merges.
- It reports security holes it finds and leaves them unchanged, unless you ask for a fix.

The plugin itself contains only Markdown instructions. It has no hooks, no servers and no programs, and it does not send data anywhere by itself.

## What to expect

We told Claude Code not to change behavior and compared the app's answers before and after a cleanup. Without dryclean, answers changed in 9 of 12 runs. With dryclean, it was 1 of 12. The real rate may be higher: two later versions that we did not release changed answers in 3 of 11 runs. Review the diff before you merge.

It costs more than just asking: about $2.80 per run on our small test apps, compared with $2.33.

## If something goes wrong

- **It only gave you a plan.** It could not find a safe way to run your project's checks. The report says what is missing.
- **Something behaves differently.** Every change is a local commit, so you can revert just that one. Then please [open an issue](https://github.com/Pacific-Feng/dryclean/issues).
- **It used too much time or money.** Point it at one folder instead of the whole repository.

[Privacy](PRIVACY.md): the author collects no data.

[Full README, benchmarks and known limits](https://github.com/Pacific-Feng/dryclean)
