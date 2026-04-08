import React from 'react';
import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import Home from './page';

describe('Home page timer behavior', () => {
  afterEach(() => {
    jest.useRealTimers();
  });

  it('updates the idle timer display when work length changes', async () => {
    const user = userEvent.setup();
    render(<Home />);

    expect(screen.getByText('25:00')).toBeInTheDocument();

    const increaseButtons = screen.getAllByRole('button', { name: '+' });
    const workIncreaseButton = increaseButtons[0];

    expect(workIncreaseButton).toBeDefined();
    if (!workIncreaseButton) {
      throw new Error('Missing work increase button');
    }

    await user.click(workIncreaseButton);

    expect(screen.getByText('26:00')).toBeInTheDocument();
  });

  it('updates the idle timer display when work length decreases', async () => {
    const user = userEvent.setup();
    render(<Home />);

    const decreaseButtons = screen.getAllByRole('button', { name: '-' });
    const workDecreaseButton = decreaseButtons[0];

    expect(workDecreaseButton).toBeDefined();
    if (!workDecreaseButton) {
      throw new Error('Missing work decrease button');
    }

    await user.click(workDecreaseButton);

    expect(screen.getByText('24:00')).toBeInTheDocument();
  });

  it('starts and pauses the timer', async () => {
    jest.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<Home />);

    await user.click(screen.getByRole('button', { name: /start/i }));

    act(() => {
      jest.advanceTimersByTime(1000);
    });

    expect(screen.getByText('24:59')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /stop/i }));

    act(() => {
      jest.advanceTimersByTime(2000);
    });

    expect(screen.getByText('24:59')).toBeInTheDocument();
  });

  it('resets back to the configured work length', async () => {
    const user = userEvent.setup();
    render(<Home />);

    const increaseButtons = screen.getAllByRole('button', { name: '+' });
    const workIncreaseButton = increaseButtons[0];

    expect(workIncreaseButton).toBeDefined();
    if (!workIncreaseButton) {
      throw new Error('Missing work increase button');
    }

    await user.click(workIncreaseButton);
    expect(screen.getByText('26:00')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /reset/i }));

    expect(screen.getByText('26:00')).toBeInTheDocument();
  });

  it('switches to a break session when the work timer completes', async () => {
    jest.useFakeTimers();
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<Home />);

    const decreaseButtons = screen.getAllByRole('button', { name: '-' });
    const workDecreaseButton = decreaseButtons[0];

    expect(workDecreaseButton).toBeDefined();
    if (!workDecreaseButton) {
      throw new Error('Missing work decrease button');
    }

    for (let remainingMinutes = 25; remainingMinutes > 1; remainingMinutes -= 1) {
      await user.click(workDecreaseButton);
    }

    expect(screen.getByText('1:00')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: /start/i }));

    act(() => {
      jest.advanceTimersByTime(60000);
    });

    expect(screen.getByText('Break Session')).toBeInTheDocument();
    expect(screen.getByText('5:00')).toBeInTheDocument();
  });
});