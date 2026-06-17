import { useEffect, useState } from 'react';
import { getAppTitle } from '../lib/data-access-title';

const DEFAULT_TITLE = 'PolyShopping';

export function useAppTitle(): string {
  const [title, setTitle] = useState(DEFAULT_TITLE);

  useEffect(() => {
    let active = true;
    getAppTitle()
      .then((fetched) => {
        if (!active) return;
        setTitle(fetched);
        document.title = fetched;
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  return title;
}
