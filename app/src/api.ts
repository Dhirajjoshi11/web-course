
// Talking to the course API. Nothing here touches React.

import { API } from './config';
import type { Item, Diet } from './types';

type ApiItem = {
  id: string;
  name: string;
  price: number | null;
  category: string;
  allergens: string[];
  vegan: boolean;
};

type Page = {
  items: ApiItem[];
  next: string | null;
  total: number;
};

async function getJSON<T>(url: URL, signal: AbortSignal): Promise<T> {
  const res = await fetch(url, { signal });

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  return res.json() as Promise<T>;
}

function convertItem(apiItem: ApiItem): Item {
  const diets: Diet[] = [];

  if (apiItem.vegan === true) {
    diets.push('vegan');
  }

  if (!apiItem.allergens.includes('gluten')) {
    diets.push('gluten-free');
  }

  if (!apiItem.allergens.includes('lactose')) {
    diets.push('lactose-free');
  }

  return {
    id: apiItem.id,
    name: apiItem.name,
    price: apiItem.price,
    diets,
    image: null,
  };
}

export async function getItems(
  customer: number,
  signal: AbortSignal,
): Promise<Item[]> {
  const all: Item[] = [];
  let cursor: string | null = null;

  do {
    const url = new URL(API + '/items');
    url.searchParams.set('customer', String(customer));
    url.searchParams.set('limit', '50');

    if (cursor) {
      url.searchParams.set('cursor', cursor);
    }

    const page = await getJSON<Page>(url, signal);

    all.push(...page.items.map(convertItem));
    cursor = page.next;
  } while (cursor);

  return all;
}
