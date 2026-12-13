
 // The café: the menu, the order, and the different views.

import { useState } from 'react';
import { NavLink, Route, Routes } from 'react-router';
import type { Item } from './types';
import Footer from './components/Footer';
import MenuPage from './pages/MenuPage';
import ItemPage from './pages/ItemPage';
import OrderPage from './pages/OrderPage';
import NotFound from './pages/NotFound';

export default function Shop() {
  const [order, setOrder] = useState<Item[]>([]);

  // Add an item to the order.
  function addToOrder(item: Item) {
    setOrder((currentOrder) => [...currentOrder, item]);
  }

  // Remove an item from the order.
  function removeFromOrder(index: number) {
    setOrder((currentOrder) =>
      currentOrder.filter((_, i) => i !== index),
    );
  }

  return (
    <>
      <header>
        <p className="logo">
          <a href="#/">Leipomo-kahvila Voisilmä</a>
        </p>

        <nav aria-label="Main">
          <ul>
            <li>
              <NavLink to="/" end>
                Menu
              </NavLink>
            </li>
            <li>
              <NavLink to="/order">
                Order ({order.length})
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <main>
        <Routes>
          <Route
            path="/"
            element={<MenuPage onAdd={addToOrder} />}
          />

          <Route
            path="/item/:id"
            element={<ItemPage onAdd={addToOrder} />}
          />

          <Route
            path="/order"
            element={
              <OrderPage
                order={order}
                onRemove={removeFromOrder}
              />
            }
          />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <Footer />
    </>
  );
}
