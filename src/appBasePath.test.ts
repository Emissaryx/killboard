import { describe, expect, it } from 'vitest';
import { appBasePath } from './appBasePath';

describe('appBasePath', () => {
  it('uses the canonical Killboard mount for its deep routes', () => {
    expect(appBasePath('/killboard')).toBe('/killboard');
    expect(appBasePath('/killboard/character/42/gear-preview')).toBe(
      '/killboard',
    );
  });

  it('leaves the standalone Pages root and similarly named paths alone', () => {
    expect(appBasePath('/')).toBe('');
    expect(appBasePath('/profile')).toBe('');
    expect(appBasePath('/killboard-old')).toBe('');
  });
});
