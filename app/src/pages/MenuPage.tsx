
// The menu view: filter buttons, search box and the cards.

import { useState } from 'react';
import type { Filter, Item } from '../types';
import type { Status } from '../Shop';
import FilterBar from '../components/FilterBar';
import Search from '../components/Search';
import MenuList from '../components/MenuList';

type MenuPageProps = {
  items: Item[];
  status: Status;
  errorMessage: string;
  onAdd: (item: Item) => void;
};

export default function MenuPage({ items, status, errorMessage, onAdd }: MenuPageProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [text, setText] = useState('');

  // Calculated from items, filter and search text.
  const query = text.trim().toLowerCase();

  const shown = items.filter((item) => {
    const name = typeof item?.name === 'string' ? item.name : '';
    const diets = Array.isArray(item?.diets) ? item.diets : [];

    return (
      (filter === 'all' || diets.includes(filter)) &&
      name.toLowerCase().includes(query)
    );
  });

  return (
    <>
      <h1>Today’s menu</h1>

      <FilterBar current={filter} onPick={setFilter} />

      <Search text={text} onText={setText} />

      {status === 'loading' && (
        <p className="status">Loading the menu…</p>
      )}

      {status === 'error' && (
        <p className="status is-error" role="alert">
          {errorMessage.toLowerCase().includes('busy')
            ? 'The server is busy. Please try again later.'
            : 'The menu could not be loaded. Please try again later.'}
        </p>
      )}

      {status === 'ready' && (
        <>
          <MenuList items={shown} onAdd={onAdd} />
          <p role="status">
            Showing {shown.length} of {items.length}.
          </p>
        </>
      )}
    </>
  );
}
