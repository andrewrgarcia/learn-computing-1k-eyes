# 03 · ToggleMessage  (12 min)

Create a React component named `ToggleMessage`. It takes a `message` string and an
optional `onToggle` callback as props.

- The message starts **hidden**.
- Render a button. Its label is `Show` while the message is hidden and `Hide` while
  it's visible.
- Clicking the button switches between hidden and visible.
- When visible, render the message inside a `<p>`. When hidden, don't render the `<p>`
  at all.
- Every time it switches, call `onToggle` with the new visibility (`true` or `false`),
  if `onToggle` was provided.

`<ToggleMessage message={'Hi there'} />` first renders as:

```html
<div>
  <button>Show</button>
</div>
```

After one click:

```html
<div>
  <button>Hide</button>
  <p>Hi there</p>
</div>
```

Reading (read it, close it, then solve):
- Part 2, Chapter 2, State: https://learn.andrewcomputing.com/react/02-state/
- Part 2, Chapter 3, Events and inputs: https://learn.andrewcomputing.com/react/03-events-and-inputs/
- Part 2, Chapter 4, Conditionals and lists: https://learn.andrewcomputing.com/react/04-conditionals-and-lists/
- Part 2, Chapter 5, Callback props: https://learn.andrewcomputing.com/react/05-callback-props/

Run: `makers test 03`
