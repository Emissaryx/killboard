import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ErrorMessage } from './ErrorMessage';

describe('ErrorMessage', () => {
  it('shows the translated heading with the error name and message', () => {
    render(<ErrorMessage message="Something broke" name="ApolloError" />);

    expect(screen.getByText('Error :(')).toBeInTheDocument();
    expect(screen.getByText('ApolloError')).toBeInTheDocument();
    expect(screen.getByText('Something broke')).toBeInTheDocument();
  });

  it('renders custom text and skips empty fields', () => {
    const { container } = render(<ErrorMessage customText="Try again later" />);

    expect(screen.getByText('Try again later')).toBeInTheDocument();
    expect(container.querySelectorAll('pre')).toHaveLength(0);
  });

  it('offers a manual retry action when one is available', () => {
    const onRetry = vi.fn();
    render(<ErrorMessage customText="Try again later" onRetry={onRetry} />);

    fireEvent.click(screen.getByRole('button', { name: 'Retry' }));

    expect(onRetry).toHaveBeenCalledOnce();
  });
});
