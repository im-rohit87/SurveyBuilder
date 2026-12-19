import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import App from './App';

vi.mock('lottie-web', () => ({
  default: {
    loadAnimation: () => ({
      destroy: () => {},
    }),
  },
}));

describe('Simplified Survey Campaign Builder', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('renders header, footer, sidebar, content editor, and live mobile preview', () => {
    render(<App />);
    expect(within(screen.getByRole('banner')).getByText('Survey Builder')).toBeInTheDocument();
    const footer = screen.getByRole('contentinfo');
    expect(within(footer).getByText('Survey Builder')).toBeInTheDocument();
    expect(within(footer).getByRole('link', { name: 'Contact via LinkedIn' })).toBeInTheDocument();
    expect(within(footer).getByRole('link', { name: 'Contact via GitHub' })).toBeInTheDocument();
    expect(within(footer).getByRole('link', { name: 'Contact via Email' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Content' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Styling' })).toBeInTheDocument();
    expect(screen.getByText('Live Preview')).toBeInTheDocument();

    const preview = screen.getByTestId('mobile-preview-container');
    expect(
      within(preview).getByText('What is your favorite technology stack?')
    ).toBeInTheDocument();
  });

  it('updates live mobile preview immediately when question title or options change', () => {
    render(<App />);
    const titleInputs = screen.getAllByLabelText('Question Title');
    fireEvent.change(titleInputs[0], {
      target: { value: 'How satisfied are you with our product?' },
    });

    const preview = screen.getByTestId('mobile-preview-container');
    expect(
      within(preview).getByRole('heading', {
        name: 'How satisfied are you with our product?',
      })
    ).toBeInTheDocument();

    const addOptionButtons = screen.getAllByRole('button', { name: /Add Option/i });
    fireEvent.click(addOptionButtons[0]);
    expect(within(preview).getByText('Option 4')).toBeInTheDocument();
  });

  it('prevents deleting options below minimum 2', () => {
    render(<App />);
    const increaseBtn = screen.getByRole('button', {
      name: /Increase number of survey pages/i,
    });
    fireEvent.click(increaseBtn);

    const q3Section = screen
      .getAllByLabelText('Question Title')[2]
      .closest('section');
    const deleteBtns = within(q3Section).getAllByRole('button', {
      name: /Delete option/i,
    });
    expect(deleteBtns).toHaveLength(2);
    expect(deleteBtns[0]).toBeDisabled();
    expect(deleteBtns[1]).toBeDisabled();
  });

  it('asks for confirmation when decreasing question count', () => {
    render(<App />);
    const decreaseBtn = screen.getByRole('button', {
      name: /Decrease number of survey pages/i,
    });
    fireEvent.click(decreaseBtn);

    expect(screen.getByText('Remove Trailing Questions?')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Reduce to 1' }));

    expect(screen.getByText('1 Page')).toBeInTheDocument();
  });

  it('executes conditional logic redirect in the live mobile preview', () => {
    render(<App />);

    // Add a conditional rule on Question 1 to skip straight to Thank You Page
    const q1Section = screen
      .getAllByLabelText('Question Title')[0]
      .closest('section');
    fireEvent.click(
      within(q1Section).getByRole('button', { name: /Add Condition/i })
    );

    const targetSelect = within(q1Section).getByLabelText('Redirect To');
    fireEvent.change(targetSelect, { target: { value: 'thank_you' } });

    const preview = screen.getByTestId('mobile-preview-container');
    fireEvent.click(
      within(preview).getByRole('button', { name: 'React & TypeScript' })
    );
    fireEvent.click(within(preview).getByRole('button', { name: 'Next' }));

    // Skipped Q2 straight to Thank You Page
    expect(
      within(preview).getByRole('heading', { name: 'Thank You!' })
    ).toBeInTheDocument();
  });

  it('supports interactive preview navigation, cross button close, and restart', () => {
    render(<App />);
    const preview = screen.getByTestId('mobile-preview-container');

    fireEvent.click(
      within(preview).getByRole('button', { name: 'React & TypeScript' })
    );
    fireEvent.click(within(preview).getByRole('button', { name: 'Next' }));

    expect(within(preview).getByText('Question 2 of 2')).toBeInTheDocument();

    fireEvent.click(within(preview).getByRole('button', { name: 'Submit' }));
    expect(
      within(preview).getByRole('heading', { name: 'Thank You!' })
    ).toBeInTheDocument();

    fireEvent.click(within(preview).getByRole('button', { name: 'Close survey' }));
    expect(within(preview).getByText('Survey Closed')).toBeInTheDocument();

    fireEvent.click(within(preview).getByRole('button', { name: 'Reopen Survey' }));
    expect(within(preview).getByText('Question 1 of 2')).toBeInTheDocument();
  });

  it('persists changes to localStorage and resets campaign on confirmation', () => {
    const { unmount } = render(<App />);
    const titleInputs = screen.getAllByLabelText('Question Title');
    fireEvent.change(titleInputs[0], {
      target: { value: 'Persisted Question Title' },
    });
    unmount();

    render(<App />);
    const preview = screen.getByTestId('mobile-preview-container');
    expect(
      within(preview).getByRole('heading', { name: 'Persisted Question Title' })
    ).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: /Reset Campaign/i }));
    const dialog = screen.getByRole('dialog');
    fireEvent.click(within(dialog).getByRole('button', { name: 'Reset Campaign' }));

    expect(
      within(screen.getByTestId('mobile-preview-container')).getByRole('heading', {
        name: 'What is your favorite technology stack?',
      })
    ).toBeInTheDocument();
  });

  it('switches to Styling tab, renders all 10 styling sections, and updates preview live', () => {
    render(<App />);
    fireEvent.click(screen.getByRole('button', { name: 'Styling' }));

    const main = screen.getByRole('main');
    expect(within(main).getByText('General Appearance')).toBeInTheDocument();
    expect(within(main).getByText('Question Title Styling')).toBeInTheDocument();
    expect(within(main).getByText('Subtitle Styling')).toBeInTheDocument();
    expect(within(main).getByText('Option List Styling')).toBeInTheDocument();
    expect(within(main).getByText('Selected Option Styling')).toBeInTheDocument();
    expect(within(main).getByText('Unselected Option Styling')).toBeInTheDocument();
    expect(within(main).getByText('Additional Comments Styling')).toBeInTheDocument();
    expect(within(main).getByText('CTA Button Styling')).toBeInTheDocument();
    expect(within(main).getByText('Cross Button Styling')).toBeInTheDocument();
    expect(within(main).getByText('Thank You Page Styling')).toBeInTheDocument();

    // Change card background color and verify live preview reflects it immediately
    const bgHexInput = within(main).getByLabelText('Background Color hex value');
    fireEvent.change(bgHexInput, { target: { value: '#fef3c7' } });

    const previewCard = screen.getByTestId('mobile-preview-card');
    expect(previewCard).toHaveStyle({ backgroundColor: 'rgb(254, 243, 199)' });
  });
});
