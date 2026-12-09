
// One card on the menu.

import { Link } from 'react-router';
import type { Item } from '../types';
import { formatPrice, dietLabel } from '../format';

type MenuItemProps = {
  item: Item;
  onAdd: (item: Item) => void;
};

export default function MenuItem({ item, onAdd }: MenuItemProps) {
  const name =
    typeof item?.name === 'string' && item.name.trim()
      ? item.name
      : 'Menu item';

  const id = typeof item?.id === 'string' ? item.id : '';
  const price =
    typeof item?.price === 'number' && Number.isFinite(item.price)
      ? item.price
      : null;

  const diets = Array.isArray(item?.diets) ? item.diets : [];

  return (
    <li className="card">
      <div className="card__text">
        <h3 className="card__name">
          <Link to={`/item/${encodeURIComponent(id)}`}>
            {name}
          </Link>
        </h3>

        <p className={price === null ? 'card__price is-ask' : 'card__price'}>
          {formatPrice(price)}
        </p>

        {diets.length > 0 && (
          <p>
            {diets.map((diet) => (
              <span key={diet} className="badge">
                {dietLabel(diet)}
              </span>
            ))}
          </p>
        )}
      </div>

      <button
        type="button"
        className="card__add"
        onClick={() => onAdd(item)}
      >
        Add to order
        <span className="visually-hidden">: {name}</span>
      </button>
    </li>
  );
}
