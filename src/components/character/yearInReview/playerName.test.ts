import { describe, expect, it } from 'vitest';
import { playerName } from './playerName';

describe('playerName', () => {
  it("strips the code from a deleted or renamed character's name", () => {
    expect(playerName('Gko5EA990D5')).toBe('Gko');
    expect(playerName('Ixi62700670')).toBe('Ixi');
    expect(playerName('Fug651C86E0')).toBe('Fug');
  });

  it('leaves a player name alone', () => {
    expect(playerName('Zumoswp')).toBe('Zumoswp');
    expect(playerName('Falinsiel')).toBe('Falinsiel');
    // Capitals A to F, but no digits: a name, not a code.
    expect(playerName('BaDEADBEEF')).toBe('BaDEADBEEF');
    expect(playerName('')).toBe('');
  });
});
