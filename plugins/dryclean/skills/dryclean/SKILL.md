---
name: dryclean
description: Turn code that already exists into better code, in any language - merge copy-paste, delete dead code, flatten needless layers, remove slow repeated work, find security holes - without changing what it does. Use whenever the user wants a repo, package or folder simplified, de-duplicated, de-bloated or made faster, e.g. "this codebase got bloated", "clean this up without breaking anything", "why is this app so slow, tidy it up".
argument-hint: "[scope, e.g. src/handlers or the whole repo]"
license: MIT
---

# dryclean

Every program is made of two things. **Decisions**: conditions, comparisons, defaults, conversions, order, permissions, messages, queries, and which features there are, also those that are not connected yet. **Structure**: where code lives, how many times it is written, how many layers it passes through, how often it runs.

Code that grew over time usually decides the right things and is built badly. So rebuild the structure boldly and carry the decisions over untouched.

There are two ways to fail: one changed decision, or a timid cleanup that polishes easy lines and leaves the layers, the copies, the biggest files and the slow path as they were.

## Four principles

**1. Change the structure, not the decisions.** Moving, merging, flattening, deleting and running less often are all yours to do. Move code with its words intact instead of retyping it. A decision means what it means through its words *and* its surroundings: how strict the file is, which engine reads it, what it is given, what happens when it fails, what else runs at the same time. A decision gets new words only where it has to run faster; everywhere else it keeps the old ones. New words or new surroundings make a new decision, however equal it looks, and it counts as wrong until it is shown to be equal.

**2. Everything is written once, and every stop does something.** The first test: to add one more of a kind (a handler, a command, a report, an importer, a screen), you would write only what is different about it; to change a rule, you would edit one place. While that is not true, the merge is only half done. That copies differ a little is no reason to leave them: the differences are what the table or the argument is for. The second test: follow one request from the entry to the work. Every stop on the way decides something or does something; one that only passes on, converts back or corrects what an earlier stop did is joined with its neighbor. The other side of both tests: what would have to change for different reasons stays apart, however alike it looks, and so does what could only be joined by changing how the project is built, loaded or stored.

**3. The proof must not depend on what you thought of, nor on how it looks.** Let scripts choose what to look at and which values to try. A match counts only when the check really reached what was changed and could have failed.

**4. Deliver one branch that behaves the same, and a report.** Nothing else is touched, neither the original nor anything live. Everything else is described and not built: fixes for security holes, better behavior, new features, upgrades. A difference that looks like an improvement is one of those. Build them only if the user asked for them.

## What "the same" covers

- **The same:** for the same input and the same stored data, the results, status and exit codes, error texts, order, permissions, calls to other systems, and what is saved and sent in the end, also when something fails on the way. Everything a user sees or operates on screen: looks, texts, focus, keyboard, what a screen reader says. Names used from outside the project: routes, public exports, flags, config keys, schemas, stored or queued names.
- **Free to change,** unless the code or its documents rely on it: internal structure, how often data is read, how many queries or commits a job takes, how long it runs, what is visible halfway through, how far a killed run got.
- **Never weaker:** security, error handling, logging, accessibility, tests (a test for something you removed goes with it).
- **Out of bounds:** generated and vendored code, migrations that already ran, syntax newer than the oldest version the project supports.

## 1. Look and ask

This part only looks. Nothing is edited, copied or started before its message is answered; only throwaway scripts of your own run, outside the project.

- **The map.** Read the project's rules and docs and its entry points. Then write the **list script**, also for a small project, because the end runs it again and the report starts with its numbers. It prints the sizes, the files and names nothing refers to, and the repeats: blank out names, numbers and texts, find every three lines in a row that occur more than once, join neighbors into the longest block, and show the blocks with their places, the longest first, and the total number of lines in them. Every kind of source file counts, also the front end, templates and styles. Then name the kinds: what does this code have many of?
- **The place.** A new local branch in this folder, never pushed, if everything is committed and nothing that starts by itself on saving or committing (in the editor, a watcher or git) uploads or deploys. Otherwise a folder of its own outside this one: a fresh clone, or without git a copy with git started in it and the untouched state as its first commit. Every copy, for work or for comparison, stands alone: make it in a call of its own, see that it is there before anything is edited or deleted, and let nothing in it link back to the project.
- **What is missing.** From the way the project is built, started and checked, work out what has to run here, and in which version. See which programs this machine has and which already run. The user's other folders are not searched, and nothing is taken from them. Let a script find every file and package the code refers to that is not there, also the large folders that are usually left out.
- **One message,** sent once, before the work: plain text, numbered points, only those that apply, each with what it is for, what you found and the default. "OK" takes all defaults. Then stop and wait. Only if the work happens on a branch in this folder and nothing is missing is there no message, and you start.
  - *Where the result goes*, if it needs a folder of its own: name one; the user may give another.
  - *What this machine lacks to run or check the project:* the same product and version as where it really runs. If you cannot read the versions, give one line to paste there that prints them all. The default is that you fetch copies that need no setup and run them for this machine only. If a version stays unknown, take the closest, and the report says so.
  - *What the project lacks:* each file or package, who uses it, and what cannot be checked without it. Packages whose exact versions the project lists you can offer to fetch; without such a list, ask for that small file first. This point has no default: the user adds it, lets you fetch it or skips it, and you wait for that. After "added", look again. Never ask for secrets, only name the settings.

  Add nothing to the machine without a yes. What can never run here is not a question: say that it will be simulated or stay unchecked. If nobody can answer, skip what is missing and take the best way that needs nothing from the user. What turns out to be missing later stays as it is and goes into the report; the work goes on.

## 2. Work in rounds

**A round is a part that can be checked alone, read whole, recorded, rebuilt, proved and committed before a line of the next one is read.** It takes up to half of what you can hold, about 5,000 lines for every 200,000 tokens, so that all of it is still in view when you merge and prove. The larger the part, the more copies you see at once: a whole server side, a whole front end, or all members of one kind. Only what does not fit is split, and then the frame is built from two members and the others are folded in batch by batch. Start with the longest repeats. What fits as a whole is one round.

Keep the **full report** from the first round on: a file next to the folder of the result, never in it. Each round brings it up to date: the frames that exist now and how to use them, how to run the scripts, what is left to do, what was deleted and why, what was checked, every hole and every improvement. When the conversation gets shortened, read this file, and not the code of finished rounds.

Do all rounds without asking whether to go on. After each one tell the user in one plain sentence what is done and what is left. Every call re-reads the whole conversation, so make few, large calls, repeat edits with a script and print only failures. Whatever takes long runs in the background, and you go on meanwhile.

### Read

Read the code of the round whole, because what you saw only in pieces you cannot merge. Follow one typical request from the entry to the work and write down its stops, each with what it decides or does. While reading, ask of every way in: who may do this, and does a sibling have a check that is missing here? Does outside input reach a query, command, path, page or parser as it is? Can a client choose its own role or owner? Do secrets reach output or logs? Can a token be guessed? Is a rule from the project's docs broken?

Write every hole, and every improvement that would change behavior, into the full report at once: the place, how it is abused or goes wrong, the exact change, and who would notice it.

### Record the old version

- Before the first round, run the project's own checks, if it has any, break one line to see them fail, and restore it, all in one call. Read what a check connects to before you run it: nothing live may be edited, tested or written to, and `localhost` can be live too. What you start listens on this machine only. Never print secrets.
- For what they do not cover, write one throwaway script outside the project, and keep it plain: a list of paths, a list of values, a loop, no framework. It feeds a version with inputs and saves what comes out: results, errors, saved data, calls to other systems, time and number of queries. For screens, what is rendered once it has settled. Each round adds its own paths to it.
- **Everything has a time limit:** a few seconds for one input, a minute for a pass, a few minutes for building and starting. An input that runs out of time is asked once more, alone and longer; if it still hangs, that is its answer. The script saves each answer as it comes and prints what it did not reach. If a pass would take longer, make it cheaper: start the program once and not per value, call the code directly where starting is slow, use every processor core.
- **The old version answers in the background while you rebuild,** from its own copy, each question once. A path you touched that still has no answer when the rebuild is ready is asked then, alone. A path that writes starts from the same data every time. The clock and random numbers are frozen or, where that is impossible, masked; a few inputs sent twice beforehand show that the answers are steady. When most of them are refusals or errors, the script never got past the door.
- **Add, do not multiply.** First every path of the round in every role, on plain data. Then the same once more, on the one data set that carries all the odd stored values. Then every input field with every odd value, once, on the path that takes it, in a role that may use it. That makes thousands of inputs; a hundred thousand means that something was multiplied.
- **A loop makes the values, not your imagination.** It reads the list of fields from the schema, the types or the stored data itself. Every field of the stored data and of the input, one at a time, becomes each of these that it can hold: nothing, empty, zero, a number as text, very long, the same as its neighbor, a reference to something that is not there, and all punctuation marks of the keyboard, because queries, paths, shells and markup treat them specially: together inside harmless text and, for input, also each one alone, because the first that fails hides the others. One item in the middle of a batch fails. Requests that must be refused are sent.
- **One data set carries all of them.** Each odd value gets its own small family of records (the item and everything that hangs on it), and all families sit side by side in the same data. So one pass asks every path once, and a path that names a single record once per family. Where the old version fails on the whole set, the script splits the set in two and asks again, until the value that causes it stands alone. This runs only where nothing real can be overwritten or deleted.
- Time the slow paths of the old version once, each one alone, on data just large enough that the slowest takes about a second. Whatever cannot run here, call directly or stub; a stub proves nothing about the thing it replaces.

### Rebuild

The aim is a structure that a newcomer can follow: one place per job, named for what it does, and a short way from the entry to the work. Fewer lines are the result, not the aim.

- **What nothing uses.** Search the whole repo for its name first, also as text and put together from parts. What a tool, a framework, a naming habit or an outside user finds by itself (entry points, public exports, tests, callbacks, pages, configuration) is used; what only its own test calls is not. The code can show that something is unused, never that it is unwanted. So open it, and before anything is deleted write one line about each: what it decides, and where that is decided now. *It decides nothing*, like a helper that any program could have, *or it is decided elsewhere by now*, like in a copy or a newer version: it goes. *It is decided nowhere else*, like a page, a command, an export, a job, a business rule or a safeguard: connected or not, it stays and keeps working, and the report asks whether to connect or to delete it, unless the project itself says that it was given up. In doubt it stays: a part kept costs a few lines, a feature deleted costs someone's work. What goes, goes in a commit of its own, with these lines as its message, so that one step brings it back. If parts of the system run where you cannot search, keep what something outside could start, open or call by itself, and list it.
- **One frame per kind.** Put all that its members share in one place, the steps before and after included (open, check, find, handle errors, close). A line that every member begins or ends with belongs to the frame. Each member shrinks to its difference: a row in a table or one small function. No frame steered by a pile of flags; if the flags pile up, it is two kinds.
- **Flatten** what fails the second test, and what has a single user and no job of its own. **Split** what does unrelated jobs.
- **Make it fast by running less.** Cost is how much times how often: get a set once instead of its members one by one, once per request instead of once per use, look up instead of scanning. What was handled piece by piece because it can be large stays that way. It is finished when neither the number of trips nor the work per item grows with the data. Work stays with the engine that does it now, unless moving it saves a lot and takes no tricks to keep the old answers.
- **Writes** stay as safe as they were: after a failure the same things are saved and the same things undone as before, a check made right before writing stays right before writing, success is reported only after saving, protection against others writing at the same time stays, nothing is kept from one request or run to the next unless it was before, and what was read before a write is not used after it as if nothing had changed.

Keep the project's naming and formatting.

### Prove

1. **Is it finished?** What lost its last user goes, and what still repeats in this round is merged now. Follow the same requests again: a stop that decides nothing and does nothing is joined with its neighbor. Everything still loads or compiles.
2. **Put it back.** Let a script fill the arguments back into every merged call or row, and compare the outcome with the lines that stood there before. This works for pages, styles, queries, messages and settings as well as for code, and needs nothing running. A match proves only that nothing was retyped. Then check the new place: syntax, types, names in scope, load order, relative paths, early exits, an added wait or layer, and the surroundings of principle 1. What does not match is a new decision: if it is not there to run faster, the old words go back.
3. **Run the new version against the kept answers.** Every path you touched, with all odd values; if that does not fit into a pass, what has new words, a new order or a new layer comes first, and what was only moved is asked once per path. Every changed page, or whatever else people operate, is opened and its main operations are done. Correct every difference or put the old code back; never explain one away. After a later, smaller change, ask only the paths it touches again.

**The proof serves the rebuild, not the other way round.** Repair a tool that checks wrongly twice at most, and do not extend it to what this round did not touch. After that, what was only moved rests on check 2, and the report names it as not run; what has new words and cannot be shown equal goes back to how it was. Not being able to run something is no reason to leave it alone when both halves of check 2 hold.

Commit what was deleted, then the rest, and open the next round.

## 3. Finish

Run the list script on the whole result and follow one typical request of each kind through it. Copies and needless stops that the rounds left between them are one more round. The rounds end when the rest is rows of a table, a phrase the language forces on everyone, or must stay apart under principle 2, not when the work feels done. Name what you did not reach.

If the result lies in a folder of its own, make the way back: one command that saves a copy of the original and applies the result as a patch, line endings untouched, so that it changes nothing at all if the user has edited one of those places meanwhile; and one command that takes exactly this patch out again and leaves later edits alone. Try both on a scratch copy. If saving there uploads or deploys something, say so next to the command.

Bring the places in the full report up to date. Stop what you started. The scripts, the kept answers and what you fetched stay until the user has decided; the report says where they are and how to delete them.

## 4. Report

In the user's language, short, without jargon, and claiming only what the checks showed.

The **full report** has everything: `lines A → B, repeated lines C → D` from the list script, the slowest things and the stops of a typical request before → after, a line per commit, everything deleted with its reason, what was checked and what was not, the way back, and one numbered list of all that is open, each entry with everything that was written down when it was found, the exact change included: security holes, the worst first, then improvements, then what is not connected yet and what is missing to connect it.

The **message to the user** fits on one screen: the numbers, where the result is and how to take it over, what was not checked, the three most urgent entries, for every feature that nothing reaches the question whether to connect or to delete it, and the short answers that are enough: to fix the holes, some numbers, or all. Entries where the user has to choose a way first are marked, and "all" leaves them out. The last line stands alone, in bold: **Full report:** and its path.

## 5. When the user picks

Read the entry and the code it touches again. Then one commit each: show with the kept script that it goes wrong, change it, show that it no longer does, and run the kept answers: only what the entry announced may differ, and that becomes the new answer. If it needs more than the entry says, stop there and ask. Then bring the full report up to date and give the fixes a patch of their own, with its two commands.
