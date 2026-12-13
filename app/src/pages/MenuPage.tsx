
// The menu view: filter buttons, search box and the cards.

import { use, useState } from 'react';
import { CustomerContext } from '../CustomerContext';
import { useMenu } from '../hooks/useMenu';
import type { Filter, Item } from '../types';
import FilterBar from '../components/FilterBar';
import Search from '../components/Search';
import MenuList from '../components/MenuList';

type MenuPageProps = {
  onAdd: (item: Item) => void;
};

export default function MenuPage({ onAdd }: MenuPageProps) {
  const customer = use(CustomerContext);
  const menuQuery = useMenu(customer);

  const [filter, setFilter] = useState<Filter>('all');
  const [text, setText] = useState('');

  if (menuQuery.isPending) {
    return (
      <>
        <h1>Today’s menu</h1>
        <p className="status">Loading the menu…</p>
      </>
    );
  }

  if (menuQuery.isError) {
    const errorMessage = menuQuery.error instanceof Error
      ? menuQuery.error.message
      : 'The menu could not be loaded.';

    return (
      <>
        <h1>Today’s menu</h1>
        <p className="status is-error" role="alert">
          {errorMessage.toLowerCase().includes('busy')
            ? 'The server is busy. Please try again later.'
            : 'The menu could not be loaded. Please try again later.'}
        </p>

        <button
          type="button"
          onClick={() => menuQuery.refetch()}
        >
          Try again
        </button>
      </>
    );
  }

  const items = menuQuery.data ?? [];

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

      {items.length === 0 ? (
        <p>No menu items are available right now.</p>
      ) : (
        <MenuList items={shown} onAdd={onAdd} />
      )}

      <p role="status">
        Showing {shown.length} of {items.length}.
      </p>
    </>
  );
}
