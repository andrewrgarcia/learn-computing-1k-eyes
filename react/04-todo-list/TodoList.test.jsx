import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TodoList from './TodoList';

test('Starts with an empty list', () => {
  render(<TodoList />);
  expect(screen.getByPlaceholderText('New task')).toBeInTheDocument();
  expect(screen.queryAllByRole('listitem')).toHaveLength(0);
});

test('Adds a task and clears the input', () => {
  render(<TodoList />);
  const input = screen.getByPlaceholderText('New task');
  fireEvent.change(input, { target: { value: 'Buy milk' } });
  fireEvent.click(screen.getByRole('button', { name: 'Add' }));
  expect(screen.getByText('Buy milk')).toBeInTheDocument();
  expect(input).toHaveValue('');
});

test('Keeps tasks in order', () => {
  render(<TodoList />);
  const input = screen.getByPlaceholderText('New task');
  fireEvent.change(input, { target: { value: 'One' } });
  fireEvent.click(screen.getByRole('button', { name: 'Add' }));
  fireEvent.change(input, { target: { value: 'Two' } });
  fireEvent.click(screen.getByRole('button', { name: 'Add' }));
  const items = screen.getAllByRole('listitem');
  expect(items[0]).toHaveTextContent('One');
  expect(items[1]).toHaveTextContent('Two');
});

test('Ignores empty input', () => {
  render(<TodoList />);
  fireEvent.click(screen.getByRole('button', { name: 'Add' }));
  expect(screen.queryAllByRole('listitem')).toHaveLength(0);
});

test('Calls onAdd with the task text', () => {
  const onAdd = jest.fn();
  render(<TodoList onAdd={onAdd} />);
  fireEvent.change(screen.getByPlaceholderText('New task'), { target: { value: 'Walk dog' } });
  fireEvent.click(screen.getByRole('button', { name: 'Add' }));
  expect(onAdd).toHaveBeenCalledWith('Walk dog');
});
