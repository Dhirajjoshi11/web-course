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
  onAdd: (item: Item) => void;
};

export default function MenuPage({ items, status, onAdd }: MenuPageProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [text, setText] = useState('');

  // Calculated, not stored: it follows from items, filter and text.
  const query = text.trim().toLowerCase();
  const shown = items.filter(
    (i) =>
      (filter === 'all' || i.diets.includes(filter)) &&
      i.name.toLowerCase().includes(query),
  );

  return (
    <>
      <h1>Today’s menu</h1>
      <FilterBar current={filter} onPick={setFilter} />
      <Search text={text} onText={setText} />
      {status === 'loading' && <p className="status">Loading the menu…</p>}
      {status === 'error' && (
        <p className="status is-error">The menu could not be loaded. Call us: 06 123 4567.</p>
      )}
      {status === 'ready' && (
        <>
          <MenuList items={shown} onAdd={onAdd} />
          <p role="status">Showing {shown.length} of {items.length}.</p>
        </>
      )}
    </>
  );
}
