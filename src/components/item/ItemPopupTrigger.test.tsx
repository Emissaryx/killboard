import { fireEvent, render, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { ItemPopupTrigger } from './ItemPopupTrigger';

const mocked = vi.hoisted(() => ({ ItemPopup: vi.fn() }));

vi.mock('./ItemPopup', () => ({ ItemPopup: mocked.ItemPopup }));

describe('ItemPopupTrigger', () => {
  beforeEach(() => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe(): void {}
        disconnect(): void {}
      },
    );
    mocked.ItemPopup.mockReset();
    mocked.ItemPopup.mockImplementation(({ itemId }: { itemId: string }) => (
      <div data-testid="item-popup">{itemId}</div>
    ));
  });

  afterEach(() => vi.unstubAllGlobals());

  it('loads item details only after the tooltip opens', async () => {
    const view = render(
      <ItemPopupTrigger itemId="42">
        <button type="button">Item</button>
      </ItemPopupTrigger>,
    );

    expect(mocked.ItemPopup).not.toHaveBeenCalled();
    fireEvent.mouseEnter(view.getByRole('button', { name: 'Item' }));
    await waitFor(() => expect(mocked.ItemPopup).toHaveBeenCalled());
    expect(mocked.ItemPopup.mock.calls[0][0].itemId).toBe('42');
  });
});
