# 05b · DailyWord  (10 min)

Create a React component named `DailyWord`. It takes a `fetchWord` prop: a function
that returns a promise. The promise resolves to one word, a string like `'ember'`.

- When the component first appears, call `fetchWord` **once**.
- While waiting, render `<p>Loading...</p>`.
- When the word arrives, remove the loading text and render `<p>Today's word: WORD</p>`,
  where WORD is the word that arrived.

In this exercise `fetchWord` always succeeds, so there is no error to handle. There is no
button either: this is the first component whose screen changes without a click.

How it starts:

The test creates it with `<DailyWord fetchWord={fetchWord} />`: one prop, a function. On the
first draw no word has arrived, so the screen shows only the loading text.

| Moment | What the component has | Screen |
|---|---|---|
| First draw | no word yet, still waiting | `Loading...` |
| `'ember'` arrives | the word, done waiting | `Today's word: ember` |

New this time: `useEffect`, and waiting for a promise with `await`.

How to start (the parts, top to bottom):
1. **Two pieces of state:** the word, and whether it is still loading. Each needs a
   starting value: look at the "First draw" row.
2. **An effect that runs once** when the component first appears. Inside it, a small
   `async` function calls `fetchWord()`, waits for the word with `await`, saves it into
   state, and says the waiting is over. Then call that small function. You never write
   `new Promise` here: `fetchWord()` already gives you one.
3. **One `if` before `return`:** still loading shows "Loading...".
4. **The `return`:** the sentence with the word in it.

You have done parts 1, 3 and 4 before. Only part 2 is new: Chapter 7's `Quote` has one like
it, with extra steps for errors that you don't need here.

Next, 06 UserList is this same component with two things added: a list instead of one word,
and an error message for when the promise fails.

Reading (read it, close it, then solve):
- Part 2, Chapter 2, State: https://learn.andrewcomputing.com/react/02-state/
- Part 2, Chapter 4, Conditionals and lists: https://learn.andrewcomputing.com/react/04-conditionals-and-lists/
- Part 2, Chapter 6, Answers that come later: https://learn.andrewcomputing.com/react/06-answers-that-come-later/
- Part 2, Chapter 7, Loading data: https://learn.andrewcomputing.com/react/07-loading-data/

Run: `makers test 05b`
