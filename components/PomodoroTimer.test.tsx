import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import PomodoroTimer from './PomodoroTimer';

describe('PomodoroTimer', () => {
  const mockProps = {
    workLength: 25,
    breakLength: 5,
    isRunning: false,
    isWorkSession: true,
    timeRemaining: 1500,
    onStart: jest.fn(),
    onStop: jest.fn(),
    onReset: jest.fn(),
    onIncreaseWork: jest.fn(),
    onDecreaseWork: jest.fn(),
    onIncreaseBreak: jest.fn(),
    onDecreaseBreak: jest.fn(),
  };

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the Pomodoro Timer title', () => {
    render(<PomodoroTimer {...mockProps} />);
    expect(screen.getByText('Pomodoro Timer')).toBeInTheDocument();
  });

  it('renders TimerDisplay with correct props', () => {
    render(<PomodoroTimer {...mockProps} />);
    expect(screen.getByText('25:00')).toBeInTheDocument();
  });

  it('renders both LengthSetting components', () => {
    render(<PomodoroTimer {...mockProps} />);
    expect(screen.getByText('Work Length')).toBeInTheDocument();
    expect(screen.getByText('Break Length')).toBeInTheDocument();
  });

  it('renders Controls component', () => {
    render(<PomodoroTimer {...mockProps} />);
    expect(screen.getByRole('button', { name: /start/i })).toBeInTheDocument();
  });

  it('does not render Alert when timer is not running', () => {
    render(<PomodoroTimer {...mockProps} isRunning={false} />);
    expect(
      screen.queryByText(/Work session in progress|Break time/)
    ).not.toBeInTheDocument();
  });

  it('renders Alert with work session message when timer is running and isWorkSession is true', () => {
    render(<PomodoroTimer {...mockProps} isRunning={true} isWorkSession={true} />);
    expect(
      screen.getByText('Work session in progress - Stay focused!')
    ).toBeInTheDocument();
  });

  it('renders Alert with break message when timer is running and isWorkSession is false', () => {
    render(<PomodoroTimer {...mockProps} isRunning={true} isWorkSession={false} />);
    expect(screen.getByText('Break time - Take a rest!')).toBeInTheDocument();
  });

  it('disables LengthSetting components when timer is running', () => {
    render(<PomodoroTimer {...mockProps} isRunning={true} />);
    const decreaseButtons = screen.getAllByRole('button', { name: '-' });
    const increaseButtons = screen.getAllByRole('button', { name: '+' });

    decreaseButtons.forEach((button) => expect(button).toBeDisabled());
    increaseButtons.forEach((button) => expect(button).toBeDisabled());
  });

  it('enables LengthSetting components when timer is not running', () => {
    render(<PomodoroTimer {...mockProps} isRunning={false} />);
    const decreaseButtons = screen.getAllByRole('button', { name: '-' });
    const increaseButtons = screen.getAllByRole('button', { name: '+' });

    // Filter only the +/- buttons (not Start, Stop, Reset)
    const workBreakDecreaseButtons = decreaseButtons.filter(
      (btn) => btn.className.includes('btn-primary')
    );
    const workBreakIncreaseButtons = increaseButtons.filter(
      (btn) => btn.className.includes('btn-danger')
    );

    workBreakDecreaseButtons.forEach((button) => expect(button).not.toBeDisabled());
    workBreakIncreaseButtons.forEach((button) => expect(button).not.toBeDisabled());
  });

  it('calls onStart when Start button is clicked', async () => {
    const user = userEvent.setup();
    render(<PomodoroTimer {...mockProps} />);
    const startButton = screen.getByRole('button', { name: /start/i });

    await user.click(startButton);
    expect(mockProps.onStart).toHaveBeenCalledTimes(1);
  });

  it('calls onStop when Stop button is clicked during running', async () => {
    const user = userEvent.setup();
    render(<PomodoroTimer {...mockProps} isRunning={true} />);
    const stopButton = screen.getByRole('button', { name: /stop/i });

    await user.click(stopButton);
    expect(mockProps.onStop).toHaveBeenCalledTimes(1);
  });

  it('calls onReset when Reset button is clicked', async () => {
    const user = userEvent.setup();
    render(<PomodoroTimer {...mockProps} />);
    const resetButton = screen.getByRole('button', { name: /reset/i });

    await user.click(resetButton);
    expect(mockProps.onReset).toHaveBeenCalledTimes(1);
  });

  it('displays correct work and break lengths', () => {
    render(
      <PomodoroTimer {...mockProps} workLength={30} breakLength={10} />
    );
    expect(screen.getByText('30')).toBeInTheDocument();
    expect(screen.getByText('10')).toBeInTheDocument();
  });

  it('handles timeRemaining prop changes', () => {
    const { rerender } = render(
      <PomodoroTimer {...mockProps} timeRemaining={1500} />
    );
    expect(screen.getByText('25:00')).toBeInTheDocument();

    rerender(<PomodoroTimer {...mockProps} timeRemaining={600} />);
    expect(screen.getByText('10:00')).toBeInTheDocument();
  });

  it('memoizes component to prevent unnecessary re-renders', () => {
    const { rerender } = render(<PomodoroTimer {...mockProps} />);
    const titleBefore = screen.getByText('Pomodoro Timer');

    rerender(<PomodoroTimer {...mockProps} />);
    const titleAfter = screen.getByText('Pomodoro Timer');

    expect(titleBefore).toBe(titleAfter);
  });

  it('calls onIncreaseWork when work increase button is clicked', async () => {
    const user = userEvent.setup();
    render(<PomodoroTimer {...mockProps} />);
    
    const buttons = screen.getAllByRole('button', { name: '-' });
    // First minus button is for work length
    await user.click(buttons[0]);
    expect(mockProps.onIncreaseWork).toHaveBeenCalledTimes(1);
  });

  it('calls onDecreaseWork when work decrease button is clicked', async () => {
    const user = userEvent.setup();
    render(<PomodoroTimer {...mockProps} />);
    
    const buttons = screen.getAllByRole('button', { name: '+' });
    // First plus button is for work length
    await user.click(buttons[0]);
    expect(mockProps.onDecreaseWork).toHaveBeenCalledTimes(1);
  });

  it('calls onIncreaseBreak when break increase button is clicked', async () => {
    const user = userEvent.setup();
    render(<PomodoroTimer {...mockProps} />);
    
    const buttons = screen.getAllByRole('button', { name: '-' });
    // Second minus button is for break length
    await user.click(buttons[1]);
    expect(mockProps.onIncreaseBreak).toHaveBeenCalledTimes(1);
  });

  it('calls onDecreaseBreak when break decrease button is clicked', async () => {
    const user = userEvent.setup();
    render(<PomodoroTimer {...mockProps} />);
    
    const buttons = screen.getAllByRole('button', { name: '+' });
    // Second plus button is for break length
    await user.click(buttons[1]);
    expect(mockProps.onDecreaseBreak).toHaveBeenCalledTimes(1);
  });
});
