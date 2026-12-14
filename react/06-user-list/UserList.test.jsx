import React from 'react';
import { render, screen } from '@testing-library/react';
import UserList from './UserList';

const users = [
  { id: 1, name: 'Ana' },
  { id: 2, name: 'Luis' },
];

test('Shows loading first', async () => {
  const fetchUsers = jest.fn(() => new Promise(() => {})); // never resolves
  render(<UserList fetchUsers={fetchUsers} />);
  expect(screen.getByText('Loading...')).toBeInTheDocument();
});

test('Renders users after they load', async () => {
  const fetchUsers = jest.fn(() => Promise.resolve(users));
  render(<UserList fetchUsers={fetchUsers} />);
  expect(await screen.findByText('Ana')).toBeInTheDocument();
  expect(screen.getByText('Luis')).toBeInTheDocument();
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
});

test('Calls fetchUsers only once', async () => {
  const fetchUsers = jest.fn(() => Promise.resolve(users));
  render(<UserList fetchUsers={fetchUsers} />);
  await screen.findByText('Ana');
  expect(fetchUsers).toHaveBeenCalledTimes(1);
});

test('Shows the error message on failure', async () => {
  const fetchUsers = jest.fn(() => Promise.reject(new Error('Network down')));
  render(<UserList fetchUsers={fetchUsers} />);
  expect(await screen.findByText('Error: Network down')).toBeInTheDocument();
  expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
});
