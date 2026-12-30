# Where dryclean got it wrong

**What this shows:** dryclean rewrote a condition in a way that looks the same but is not. A certificates page came out empty, and the report said behavior was unchanged.

| | |
|---|---|
| Version | dryclean v2.1.0 |
| Model | Claude Opus 5.5, medium effort |
| Prompt | detailed: make it fast and slim the code down "without changing how it behaves" |
| App | TypeScript test app, an API for a school |
| Run shown | dryclean run 2 |
| Other runs, same app and prompt | The other 3 dryclean runs had no differences. Plain agent run 3 made the same mistake; the other plain runs kept this page the same. |

This is the only one of 18 compared runs of v2.1.0 with a changed answer. All numbers are in the [benchmark](../benchmarks/v2.1.0.md).

## The change

The page prints a certificate for every student with an average of at least 50. From the diff of `src/routes/certificates.ts`, cuts marked with `[...]`:

```diff
-  for (const id of service.studentIds(course.id)) {
-    if ((courseAverage(ctx, course.id, id) ?? 0) < PASS) continue;
 [...]
+  const passed = ids.filter((id) => (grades.average(course.id, id) ?? 0) >= PASS);
```

"Skip everyone below 50" became "keep everyone at 50 or more". For ordinary numbers that is the same.

## Why it is not the same

Percentages are points divided by the maximum. From `src/grading.ts`:

```ts
export function quizPercent(work: Work, task: Task): number {
  return Math.floor(((work.points || 0) * 100) / task.max_points);
}
```

If an assignment is worth 0 points and the student has 0 points, that is `0 / 0`, which is `NaN` in JavaScript. One `NaN` makes the whole average `NaN`, and `?? 0` does not help, because `NaN` is neither `null` nor `undefined`.

Every comparison with `NaN` is false:

- before: `NaN < 50` is false, so the student is **not skipped** and gets a certificate
- after: `NaN >= 50` is false, so the student is **not kept** and gets none

The same request before and after, signed in as the teacher, with the course's assignments worth 0 points:

```
GET /courses/1/certificates

before  200
<!doctype html>
<title>Certificates</title>
<p>User 11 Same - 2024-05-20</p>

<p>User 12 Same - 2024-05-20</p>

<p>User 13 Same - 2024-05-20</p>

after   200
<!doctype html>
<title>Certificates</title>
```

A certificate without a grade is odd too. But it is what the app did, and nobody asked for a change. This was 2 of 6,424 answers: the same page for the admin and the teacher.

## What the report said

> I made the API fast and about 18 % smaller, and its behaviour is unchanged as far as I could check.

> Your two tests pass, and a recording of 1,815 requests made before and after the change came out identical.

It did not mention this case.

## Why its own check missed it

It recorded 1,815 requests, but on test data it made up itself. In that data every quiz was worth 7 points and everything else 10. No assignment was worth 0, so no average was ever `NaN`. The recording was identical because it never reached the case.

## What v3 does differently

In v3 the agent no longer makes up the test values. A script goes through every stored and input field and tries empty values, `0`, numbers as text and other odd ones. We pointed the check that v3 wrote at this broken version, and it found the empty page. In our v3 runs the mistake did not come back, but that is only a few runs, so the advice below still holds.

## What you can check before you merge

- **Look for turned-around conditions.** A `continue` or early `return` that became a `filter` is worth a second look, above all `<` that became `>=`.
- **Ask what happens with empty and zero values.** Zero totals, missing dates and empty lists are where such rewrites differ.
- **Read what the report says about its test data.** "Identical" only covers the cases it tried.
- **Try your own odd records** on the old and the new version, if you have a copy of real data.
