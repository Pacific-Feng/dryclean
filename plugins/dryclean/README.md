# dryclean

**Deletes more. Doesn't change behavior without asking.**

dryclean is a skill that cleans up the code you already have. It merges copy-paste, removes dead code, speeds up slow paths, and checks that the app still gives the same answers.

Type `/dryclean`, or just say: *"This repo got bloated. Make it leaner without changing what it does."*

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

[Full README, benchmarks and known limits](https://github.com/Pacific-Feng/dryclean)
