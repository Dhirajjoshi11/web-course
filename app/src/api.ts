
// Talking to the course API. Nothing here touches React.

import { API } from './config';
import type { Item, Diet } from './types';

type ApiItem = {
  id?: unknown;
  name?: unknown;
  price?: unknown;
  allergens?: unknown;
  vegan?: unknown;
  image?: unknown;
};

type Page = {
  items?: unknown;
  next?: unknown;
};

// Wait before retrying, while allowing cancellation.
function wait(milliseconds: number, signal: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    if (signal.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }

    const timer = setTimeout(() => {
      signal.removeEventListener('abort', handleAbort);
      resolve();
    }, milliseconds);

    function handleAbort() {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    }

    signal.addEventListener('abort', handleAbort, { once: true });
  });
}

// Fetch JSON and retry HTTP 429 responses.
async function getJSON<T>(url: URL, signal: AbortSignal): Promise<T> {
  for (let attempt = 1; attempt <= 3; attempt++) {
    const res = await fetch(url, { signal });

    if (res.status === 429) {
      if (attempt === 3) {
        throw new Error(
          'The server is busy. Please try again later.',
        );
      }

      const retryHeader = Number(res.headers.get('Retry-After'));

      const seconds =
        Number.isFinite(retryHeader) && retryHeader > 0
          ? retryHeader
          : 3;

      await wait(seconds * 1000, signal);
      continue;
    }

    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }

    return res.json() as Promise<T>;
  }

  throw new Error('The server is busy. Please try again later.');
}

// Convert API data into a safe menu item.
function convertItem(value: unknown, index: number): Item {
  const apiItem: ApiItem =
    value && typeof value === 'object' && !Array.isArray(value)
      ? value as ApiItem
      : {};

  const id =
    typeof apiItem.id === 'string' || typeof apiItem.id === 'number'
      ? String(apiItem.id)
      : `item-${index}`;

  const name =
    typeof apiItem.name === 'string' && apiItem.name.trim()
      ? apiItem.name.trim()
      : 'Menu item';

  const price =
    typeof apiItem.price === 'number' && Number.isFinite(apiItem.price)
      ? apiItem.price
      : null;

  const allergens = Array.isArray(apiItem.allergens)
    ? apiItem.allergens.filter(
        (allergen): allergen is string =>
          typeof allergen === 'string',
      )
    : [];

  const diets: Diet[] = [];

  if (apiItem.vegan === true) {
    diets.push('vegan');
  }

  if (!allergens.includes('gluten')) {
    diets.push('gluten-free');
  }

  if (!allergens.includes('lactose')) {
    diets.push('lactose-free');
  }

  // Only keep a valid image URL. Missing images stay null.
  const image =
    typeof apiItem.image === 'string' &&
    apiItem.image.trim() &&
    /^https?:\/\//i.test(apiItem.image.trim())
      ? apiItem.image.trim()
      : null;

  return {
    id,
    name,
    price,
    diets,
    image,
  };
}

// Load all menu pages from the API.
export async function getItems(
  customer: number,
  signal: AbortSignal,
): Promise<Item[]> {
  const all: Item[] = [];
  let cursor: string | null = null;
  let index = 0;

  do {
    const url = new URL(API + '/items');

    url.searchParams.set('customer', String(customer));
    url.searchParams.set('limit', '50');

    if (cursor) {
      url.searchParams.set('cursor', cursor);
    }

    const page = await getJSON<Page>(url, signal);

    const pageItems = Array.isArray(page.items)
      ? page.items
      : [];

    for (const value of pageItems) {
      all.push(convertItem(value, index));
      index++;
    }

    cursor =
      typeof page.next === 'string' && page.next.length > 0
        ? page.next
        : null;

  } while (cursor);

  return all;
}
