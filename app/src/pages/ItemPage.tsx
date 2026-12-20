
// One item's own page: /item/bun, /item/soup …

import { use } from 'react';
import { Link, useParams } from 'react-router';
import { CustomerContext } from '../CustomerContext';
import { useMenu } from '../hooks/useMenu';
import type { Item } from '../types';
import { formatPrice, dietLabel } from '../format';
import NotFound from './NotFound';

type ItemPageProps = {
  onAdd: (item: Item) => void;
};

export default function ItemPage({ onAdd }: ItemPageProps) {
  const { id } = useParams();
  const customer = use(CustomerContext);
  const menuQuery = useMenu(customer);

  if (menuQuery.isPending) {
    return <p className="status">Loading…</p>;
  }

  if (menuQuery.isError) {
    return (
      <p className="status is-error">
        {menuQuery.error instanceof Error
          ? menuQuery.error.message
          : 'The menu could not be loaded.'}
      </p>
    );
  }

  const items = menuQuery.data ?? [];

  const item = items.find(
    (entry) => String(entry.id) === id,
  );

  if (!item) {
    return <NotFound />;
  }

  const name =
    typeof item.name === 'string' && item.name.trim()
      ? item.name
      : 'Menu item';

  const price =
    typeof item.price === 'number' && Number.isFinite(item.price)
      ? item.price
      : null;

  const diets = Array.isArray(item.diets) ? item.diets : [];

  return (
    <article>
      <h1>{name}</h1>

      <p className="card__price">{formatPrice(price)}</p>

      {diets.length > 0 && (
        <p>{diets.map(dietLabel).join(', ')}</p>
      )}

      <p>
        <button type="button" onClick={() => onAdd(item)}>
          Add to order
        </button>

        {' '}

        <button
          type="button"
          onClick={async () => {
            if (navigator.share) {
              try {
                await navigator.share({
                  title: name,
                  text: `Check out ${name} at Leipomo-kahvila Voisilmä!`,
                  url: window.location.href,
                });
              } catch (error) {
                if (error instanceof Error && error.name !== 'AbortError') {
                  console.error('Sharing failed:', error);
                }
              }
            } else {
              alert('Sharing is not supported on this device or browser.');
            }
          }}
        >
          Share item
        </button>
      </p>

      <p>
        <Link to="/">Back to the menu</Link>
      </p>
    </article>
  );
}
