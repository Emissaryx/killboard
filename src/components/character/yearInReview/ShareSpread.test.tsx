import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { SHARE_SITE, ShareSpread } from './ShareSpread';
import { spreadImage } from './spreadImage';

vi.mock('./spreadImage', () => ({ spreadImage: vi.fn() }));

const drawn = vi.mocked(spreadImage);

const renderShare = (page?: string) =>
  render(
    <MemoryRouter
      initialEntries={[`/profile/year-in-review${page ? `?page=${page}` : ''}`]}
    >
      <ShareSpread caption="Falinsiel: 2026 in Review" year={2026} />
    </MemoryRouter>,
  );

/** A touch screen's coarse pointer, or a mouse's fine one. */
const pointer = (coarse: boolean) =>
  vi.stubGlobal(
    'matchMedia',
    vi.fn(() => ({ matches: coarse })),
  );

describe('ShareSpread', () => {
  let tome: HTMLElement;
  const revoke = vi.fn();

  beforeEach(() => {
    tome = document.createElement('div');
    tome.className = 'tome';
    document.body.append(tome);
    URL.createObjectURL = vi.fn(() => 'blob:spread');
    URL.revokeObjectURL = revoke;
  });

  afterEach(() => {
    tome.remove();
    drawn.mockReset();
    revoke.mockReset();
  });

  it('pictures the open spread, captioned with where it came from', async () => {
    drawn.mockResolvedValue(new Blob(['png'], { type: 'image/png' }));
    renderShare('scenarios');

    fireEvent.click(screen.getByRole('button', { name: 'Share' }));

    expect(screen.getByRole('dialog')).toBeInTheDocument();
    expect(screen.getByText('Drawing the spread…')).toBeInTheDocument();
    expect(await screen.findByRole('img')).toHaveAttribute(
      'src',
      'blob:spread',
    );
    expect(drawn).toHaveBeenCalledWith(
      tome,
      `Falinsiel: 2026 in Review · ${SHARE_SITE}`,
    );
    expect(screen.getByRole('link', { name: 'Download' })).toHaveAttribute(
      'download',
      'tome-of-war-2026-scenarios.png',
    );
  });

  it('names the title spread when no page is open', async () => {
    drawn.mockResolvedValue(new Blob(['png'], { type: 'image/png' }));
    renderShare();

    fireEvent.click(screen.getByRole('button', { name: 'Share' }));

    expect(
      await screen.findByRole('link', { name: 'Download' }),
    ).toHaveAttribute('download', 'tome-of-war-2026-title.png');
  });

  it('says so when the picture could not be drawn', async () => {
    drawn.mockRejectedValue(new Error('no'));
    renderShare();

    fireEvent.click(screen.getByRole('button', { name: 'Share' }));

    expect(
      await screen.findByText('The picture could not be drawn.'),
    ).toBeInTheDocument();
  });

  it('closes on Escape, letting the picture go', async () => {
    drawn.mockResolvedValue(new Blob(['png'], { type: 'image/png' }));
    renderShare();

    fireEvent.click(screen.getByRole('button', { name: 'Share' }));
    await screen.findByRole('img');
    fireEvent.keyDown(document, { key: 'Escape' });

    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
    expect(revoke).toHaveBeenCalledWith('blob:spread');
  });
  describe('the share sheet', () => {
    beforeEach(() => {
      drawn.mockResolvedValue(new Blob(['png'], { type: 'image/png' }));
      Object.defineProperty(navigator, 'canShare', {
        configurable: true,
        value: () => true,
      });
    });

    afterEach(() => {
      vi.unstubAllGlobals();
      Reflect.deleteProperty(navigator, 'canShare');
    });

    it('is offered on a phone', async () => {
      pointer(true);
      renderShare();

      fireEvent.click(screen.getByRole('button', { name: 'Share' }));

      expect(
        await screen.findByRole('button', { name: 'Share…' }),
      ).toBeInTheDocument();
    });

    it('is not offered on a computer, where it does not reach Discord', async () => {
      pointer(false);
      renderShare();

      fireEvent.click(screen.getByRole('button', { name: 'Share' }));
      await screen.findByRole('img');

      expect(
        screen.queryByRole('button', { name: 'Share…' }),
      ).not.toBeInTheDocument();
    });
  });
});
