# 04 · TodoList  (12 min)

Create a React component named `TodoList`. It takes an optional `onAdd` callback as a
prop.

- Render a text `<input>` with `placeholder="New task"`.
- Render a button labeled `Add`.
- Render a `<ul>` with one `<li>` per task added so far. It starts empty.
- Clicking `Add` adds the input's current text as a new `<li>` at the **end** of the
  list, then clears the input.
- If the input is empty, clicking `Add` does nothing.
- Every time a task is added, call `onAdd` with the task text, if `onAdd` was provided.

After typing `Buy milk` and clicking Add, `<TodoList />` renders:

```html
<div>
  <input placeholder="New task" value="" />
  <button>Add</button>
  <ul>
    <li>Buy milk</li>
  </ul>
</div>
```

Reading (read it, close it, then solve):
- Part 2, Chapter 2, State: https://learn.andrewcomputing.com/react/02-state/
- Part 2, Chapter 3, Events and inputs: https://learn.andrewcomputing.com/react/03-events-and-inputs/
- Part 2, Chapter 4, Conditionals and lists: https://learn.andrewcomputing.com/react/04-conditionals-and-lists/
- Part 2, Chapter 5, Callback props: https://learn.andrewcomputing.com/react/05-callback-props/

Run: `makers test 04`
