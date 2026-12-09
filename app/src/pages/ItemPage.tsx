
// One item's own page: /item/bun, /item/soup …

import { Link, useParams } from 'react-router';
import type { Item } from '../types';
import type { Status } from '../Shop';
import { formatPrice, dietLabel } from '../format';
import NotFound from './NotFound';

type ItemPageProps = {
  items: Item[];
  status: Status;
  onAdd: (item: Item) => void;
};

export default function ItemPage({ items, status, onAdd }: ItemPageProps) {
  const { id } = useParams();

  if (status === 'loading') {
    return <p className="status">Loading…</p>;
  }

  if (status === 'error') {
    return (
      <p className="status is-error">
        The menu could not be loaded.
      </p>
    );
  }

  const item = items.find(
    (entry) => entry && String(entry.id) === id,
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
      </p>

      <p>
        <Link to="/">Back to the menu</Link>
      </p>
    </article>
  );
}
