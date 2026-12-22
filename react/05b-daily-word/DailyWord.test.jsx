import React from 'react';
import { render, screen } from '@testing-library/react';
import DailyWord from './DailyWord';

test('Shows loading first', () => {
  const fetchWord = jest.fn(() => new Promise(() => {})); // never resolves
  render(<DailyWord fetchWord={fetchWord} />);
  expect(screen.getByText('Loading...')).toBeInTheDocument();
});

test('Shows the word when it arrives', async () => {
  const fetchWord = jest.fn(() => Promise.resolve('ember'));
  render(<DailyWord fetchWord={fetchWord} />);
  expect(await screen.findByText("Today's word: ember")).toBeInTheDocument();
});

test('Removes the loading text when the word arrives', async () => {
  const fetchWord = jest.fn(() => Promise.resolve('river'));
  render(<DailyWord fetchWord={fetchWord} />);
  await screen.findByText("Today's word: river");
  expect(screen.queryByText('Loading...')).not.toBeInTheDocument();
});

test('Calls fetchWord only once', async () => {
  const fetchWord = jest.fn(() => Promise.resolve('ember'));
  render(<DailyWord fetchWord={fetchWord} />);
  await screen.findByText("Today's word: ember");
  expect(fetchWord).toHaveBeenCalledTimes(1);
});
