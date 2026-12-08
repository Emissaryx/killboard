import { describe, expect, it, vi } from 'vitest';
import { CombinedGraphQLErrors } from '@apollo/client';
import {
  onlyFieldFailed,
  withDeadline,
  withRetry,
} from './useCharacterYearInReview';

describe('withRetry', () => {
  it('tries a failed query again', async () => {
    const task = vi
      .fn<() => Promise<string>>()
      .mockRejectedValueOnce(new Error('Unexpected Execution Error'))
      .mockResolvedValueOnce('page');
    await expect(withRetry(task)).resolves.toBe('page');
    expect(task).toHaveBeenCalledTimes(2);
  });

  it('gives up after the last attempt', async () => {
    const task = vi
      .fn<() => Promise<string>>()
      .mockRejectedValue(new Error('timeout'));
    await expect(withRetry(task)).rejects.toThrow('timeout');
    expect(task).toHaveBeenCalledTimes(2);
  });
});

const graphQLErrors = (...paths: string[][]) =>
  new CombinedGraphQLErrors({
    data: null,
    errors: paths.map((path) => ({
      message: 'Unexpected Execution Error',
      path,
    })),
  });

describe('onlyFieldFailed', () => {
  it('accepts errors that are all on the field', () => {
    expect(onlyFieldFailed(graphQLErrors(['skirmishes']), 'skirmishes')).toBe(
      true,
    );
  });

  it('rejects errors on any other field', () => {
    expect(
      onlyFieldFailed(graphQLErrors(['skirmishes'], ['kills']), 'skirmishes'),
    ).toBe(false);
  });

  it('rejects network and other errors', () => {
    expect(onlyFieldFailed(new Error('Failed to fetch'), 'skirmishes')).toBe(
      false,
    );
  });
});

describe('withDeadline', () => {
  it('passes the value on when it comes in time', async () => {
    await expect(withDeadline(Promise.resolve('totals'), 1000)).resolves.toBe(
      'totals',
    );
  });

  it('gives null for a failure', async () => {
    await expect(
      withDeadline(Promise.reject(new Error('timeout')), 1000),
    ).resolves.toBeNull();
  });

  it('gives null once the deadline passes', async () => {
    vi.useFakeTimers();
    try {
      const late = withDeadline(new Promise<string>(() => {}), 1000);
      vi.advanceTimersByTime(1000);
      await expect(late).resolves.toBeNull();
    } finally {
      vi.useRealTimers();
    }
  });
});
