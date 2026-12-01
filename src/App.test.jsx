import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import App from './App';

// TEST 1: Valid Input / Initial Render
test('renders the roster, summary cards, and initial state correctly', () => {
  render(<App />);

  // Check headers and static text
  expect(screen.getByText('Student Attendance')).toBeInTheDocument();
  expect(screen.getByText('Class roster')).toBeInTheDocument();
  
  // Check initial students are rendered
  expect(screen.getByText('Alice')).toBeInTheDocument();
  expect(screen.getByText('Jasmine')).toBeInTheDocument();

  // Check initial summary counts (all should be 0 except total students)
  // We target the <strong> tag immediately preceding the <p> tag
  const presentCount = screen.getByText('Present').previousElementSibling;
  const absentCount = screen.getByText('Absent').previousElementSibling;
  const lateCount = screen.getByText('Late').previousElementSibling;

  expect(presentCount).toHaveTextContent('0');
  expect(absentCount).toHaveTextContent('0');
  expect(lateCount).toHaveTextContent('0');
});

// TEST 2: Alternative Outcome / Meaningful Behavior (Status Cycling)
test('cycles a student through all statuses and updates the summary', async () => {
  const user = userEvent.setup();
  render(<App />);

  const aliceBtn = screen.getByRole('button', { name: /Update Alice's attendance/i });
  
  // 1. Default -> Present
  await user.click(aliceBtn);
  // Verify button aria-label updated
  expect(aliceBtn).toHaveAttribute('aria-label', expect.stringContaining('Current status: present'));
  // Verify summary count updated to 1
  const presentCount = screen.getByText('Present').previousElementSibling;
  expect(presentCount).toHaveTextContent('1');
  // Verify the Perfect Attendance star appears for Alice
  expect(screen.getByLabelText(/Eligible for perfect attendance award/i)).toBeInTheDocument();

  // 2. Present -> Absent
  await user.click(aliceBtn);
  expect(aliceBtn).toHaveAttribute('aria-label', expect.stringContaining('Current status: absent'));
  
  const absentCount = screen.getByText('Absent').previousElementSibling;
  expect(absentCount).toHaveTextContent('1');
  // Present count should go back to 0
  expect(presentCount).toHaveTextContent('0');
  // Star should disappear
  expect(screen.queryByLabelText(/Eligible for perfect attendance award/i)).not.toBeInTheDocument();

  // 3. Absent -> Late
  await user.click(aliceBtn);
  expect(aliceBtn).toHaveAttribute('aria-label', expect.stringContaining('Current status: late'));
  const lateCount = screen.getByText('Late').previousElementSibling;
  expect(lateCount).toHaveTextContent('1');

  // 4. Late -> Default
  await user.click(aliceBtn);
  expect(aliceBtn).toHaveAttribute('aria-label', expect.stringContaining('Current status: default'));
  expect(lateCount).toHaveTextContent('0');
});

// TEST 3: Boundary / Multi-student Logic
test('updates counts correctly when multiple students change status', async () => {
  const user = userEvent.setup();
  render(<App />);

  const aliceBtn = screen.getByRole('button', { name: /Update Alice's attendance/i });
  const bobBtn = screen.getByRole('button', { name: /Update Bob's attendance/i });

  // Set Alice to Present
  await user.click(aliceBtn);
  // Set Bob to Present
  await user.click(bobBtn);

  // Both should reflect in the summary
  const presentCount = screen.getByText('Present').previousElementSibling;
  expect(presentCount).toHaveTextContent('2');
  
  // Perfect attendance summary should also say 2 Students
  expect(screen.getByText('2 Students')).toBeInTheDocument();

  // Set Bob to Absent, Alice should stay Present
  await user.click(bobBtn); // Bob: Present -> Absent
  
  expect(presentCount).toHaveTextContent('1');
  const absentCount = screen.getByText('Absent').previousElementSibling;
  expect(absentCount).toHaveTextContent('1');
});