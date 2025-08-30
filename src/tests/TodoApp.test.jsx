import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import TodoApp from '../components/TodoApp';

test('renders input and add button', () => {
  render(<TodoApp />);
  expect(screen.getByPlaceholderText(/add todo/i)).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /add/i })).toBeInTheDocument();
});

test('adds and deletes todos', async () => {
  render(<TodoApp />);
  const input = screen.getByPlaceholderText(/add todo/i);
  const addBtn = screen.getByRole('button', { name: /add/i });

  await userEvent.type(input, 'Learn RTL');
  await userEvent.click(addBtn);
  expect(screen.getByText('Learn RTL')).toBeInTheDocument();

  const deleteBtn = screen.getByRole('button', { name: /delete/i });
  await userEvent.click(deleteBtn);
  expect(screen.queryByText('Learn RTL')).not.toBeInTheDocument();
});
