# 06 · UserList  (15 min)

Create a React component named `UserList`. It takes a `fetchUsers` prop: a function
that returns a Promise resolving to an array of users like `{ id: 1, name: 'Ana' }`.

- When the component first appears, call `fetchUsers` **once**.
- While waiting, render `<p>Loading...</p>`.
- When the promise resolves, remove the loading text and render a `<ul>` with one
  `<li>` per user showing the user's `name`.
- If the promise rejects with an error, remove the loading text and render
  `<p>Error: MESSAGE</p>`, where MESSAGE is `error.message`.

Do 05b DailyWord first: it has the same effect, with one word instead of a list and no
errors. New this time: handling a promise that rejects. The tests use
`await screen.findByText(...)`, which keeps checking until the text shows up.

How to start (the parts, top to bottom):
1. **Three pieces of state:** the users once they arrive, whether it is still loading, and
   the error if one happens. Each needs a starting value.
2. **An effect that runs once** when the component first appears: it calls `fetchUsers()`,
   waits for the answer with `await`, and saves the users or the error into state. You
   never write `new Promise` here: `fetchUsers()` already gives you one.
3. **The `if`s before `return`:** loading shows "Loading...", an error shows the error.
4. **The list:** a `<ul>` with one `<li>` per user, as in 04 TodoList and 05 FilterList.

You have done all four parts before, except the error: catching it in part 2 and showing it
in part 3. Chapter 7's `Quote` does both.

Reading (read it, close it, then solve):
- Part 2, Chapter 2, State: https://learn.andrewcomputing.com/react/02-state/
- Part 2, Chapter 4, Conditionals and lists: https://learn.andrewcomputing.com/react/04-conditionals-and-lists/
- Part 2, Chapter 6, Answers that come later: https://learn.andrewcomputing.com/react/06-answers-that-come-later/
- Part 2, Chapter 7, Loading data: https://learn.andrewcomputing.com/react/07-loading-data/

Run: `makers test 06`
