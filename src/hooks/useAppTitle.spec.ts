import { renderHook, waitFor } from '@testing-library/react';
import { useAppTitle } from './useAppTitle';

describe('useAppTitle', () => {
  beforeEach(() => {
    document.title = 'PolyShopping';
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('returns the fallback title before the fetch resolves', () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => new Promise(() => {}))
    );

    const { result } = renderHook(() => useAppTitle());

    expect(result.current).toBe('PolyShopping');
  });

  it('updates the title and document.title when the fetch succeeds', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() =>
        Promise.resolve({
          ok: true,
          json: () => Promise.resolve({ title: 'Fetched Store' }),
        })
      )
    );

    const { result } = renderHook(() => useAppTitle());

    await waitFor(() => expect(result.current).toBe('Fetched Store'));
    expect(document.title).toBe('Fetched Store');
  });

  it('keeps the fallback title when the fetch fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(() => Promise.resolve({ ok: false, status: 500 }))
    );

    const { result } = renderHook(() => useAppTitle());

    await waitFor(() => expect(result.current).toBe('PolyShopping'));
    expect(document.title).toBe('PolyShopping');
  });
});
