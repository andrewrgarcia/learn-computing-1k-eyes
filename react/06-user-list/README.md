# 06 · UserList  (15 min)

Create a React component named `UserList`. It takes a `fetchUsers` prop: a function
that returns a Promise resolving to an array of users like `{ id: 1, name: 'Ana' }`.

- When the component first appears, call `fetchUsers` **once**.
- While waiting, render `<p>Loading...</p>`.
- When the promise resolves, remove the loading text and render a `<ul>` with one
  `<li>` per user showing the user's `name`.
- If the promise rejects with an error, remove the loading text and render
  `<p>Error: MESSAGE</p>`, where MESSAGE is `error.message`.

New this time: `useEffect` and async tests. The tests use `await screen.findByText(...)`,
which keeps checking until the text shows up.

Reading (read it, close it, then solve):
- Part 2, Chapter 2, State: https://learn.andrewcomputing.com/react/02-state/
- Part 2, Chapter 4, Conditionals and lists: https://learn.andrewcomputing.com/react/04-conditionals-and-lists/
- Part 2, Chapter 6, Answers that come later: https://learn.andrewcomputing.com/react/06-answers-that-come-later/
- Part 2, Chapter 7, Loading data: https://learn.andrewcomputing.com/react/07-loading-data/

Run: `makers test 06`
