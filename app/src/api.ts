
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

// Error returned by the course API.
export class ApiError extends Error {
  status: number;
  retryAfter?: number;

  constructor(status: number, retryAfter?: number) {
    super(
      status === 429
        ? 'The server is busy. Please try again later.'
        : `HTTP ${status}`,
    );

    this.name = 'ApiError';
    this.status = status;
    this.retryAfter = retryAfter;
  }
}

// Fetch JSON and report API errors to TanStack Query.
async function getJSON<T>(
  url: URL,
  signal: AbortSignal,
): Promise<T> {
  const res = await fetch(url, { signal });

  if (!res.ok) {
    const header = res.headers.get('Retry-After');
    const seconds = header ? Number(header) : NaN;

    throw new ApiError(
      res.status,
      Number.isFinite(seconds) && seconds > 0
        ? seconds
        : undefined,
    );
  }

  return res.json() as Promise<T>;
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
