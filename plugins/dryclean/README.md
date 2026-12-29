# dryclean

**Cleans up your code. Doesn't change behavior without asking.**

dryclean is a skill that cleans up the code you already have. It merges copy-paste, removes dead code, speeds up slow paths, and checks that the app still gives the same answers.

## Install

```
/plugin install dryclean --marketplace Pacific-Feng/dryclean
```

<sub>Older Claude Code (before 2.1.275)? Run `/plugin marketplace add Pacific-Feng/dryclean` first, then `/plugin install dryclean@dryclean`.</sub>

## Try it

Type `/dryclean`, or ask in your own words:

- *"This repo got bloated. Make it leaner without changing what it does."*
- *"These five handlers are copies of each other. Merge them, but keep every difference between them."*
- *"The import and the reports page are slow. Speed them up and remove dead code. Responses must stay the same."*
- *"Don't edit anything. Show me what you would clean up, and any security holes you find."*

## What it does with your code

- It reads the code in the folder you point it at and works on a new local branch, in a few commits you can review or revert. If you have unsaved work there, it works in a separate copy.
- It runs your project's own tests. For what they do not cover, it writes a temporary script outside the project that asks the old and the new version the same questions and compares the answers.
- If something it needs is missing, it asks you once, before it starts.
- It never pushes or merges.
- It reports the security holes it finds and leaves them unchanged. At the end it offers to fix them; you decide.

The plugin contains only Markdown instructions. It has no programs and no servers, and it does not send data anywhere by itself.

## What to expect

In our test with five small apps and Claude Opus 5.6 (one run each), v3.0.0:

- changed none of the 9,017 answers we compared,
- made the slowest pages and imports 14 to 130 times faster,
- removed 252 of about 1,250 lines on average,
- kept all 7 features that were finished but not connected yet, and asked about them,
- cost $2.02 and took 11 minutes on average.

It is not perfect: it can delete a small rule that sits in an unused helper, or turn a crash into an error message. The report names both. **Read the report and the diff before you merge.**

## If something goes wrong

- **Something behaves differently.** Every change is a local commit, so you can revert just that one. Then please [open an issue](https://github.com/Pacific-Feng/dryclean/issues).
- **Something was not checked.** The report says what could not be run on your machine. Look at those places yourself.
- **It used too much time or money.** Point it at one folder instead of the whole project.

[Privacy](PRIVACY.md): the author collects no data.

[Full README, benchmarks and known limits](https://github.com/Pacific-Feng/dryclean)
