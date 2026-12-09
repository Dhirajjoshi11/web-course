
// The café: the menu, the order, and the different views.

import { use, useEffect, useState } from 'react';
import { NavLink, Route, Routes } from 'react-router';
import type { Item } from './types';
import { CustomerContext } from './CustomerContext';
import { getItems } from './api';
import Footer from './components/Footer';
import MenuPage from './pages/MenuPage';
import ItemPage from './pages/ItemPage';
import OrderPage from './pages/OrderPage';
import NotFound from './pages/NotFound';

export type Status = 'loading' | 'error' | 'ready';

export default function Shop() {
  const customer = use(CustomerContext);

  const [items, setItems] = useState<Item[]>([]);
  const [status, setStatus] = useState<Status>('loading');
  const [errorMessage, setErrorMessage] = useState('');

  const [order, setOrder] = useState<Item[]>([]);

  // Load menu items from the course API.
  useEffect(() => {
    if (customer === null) return;

    const ctrl = new AbortController();

    setStatus('loading');
    setErrorMessage('');

    getItems(customer, ctrl.signal)
      .then((data) => {
        setItems(data);
        setErrorMessage('');
        setStatus('ready');
      })
      .catch((error: unknown) => {
        if (error instanceof Error && error.name === 'AbortError') {
          return;
        }

        console.error(error);

        setErrorMessage(
          error instanceof Error
            ? error.message
            : 'The menu could not be loaded.',
        );

        setStatus('error');
      });

    return () => ctrl.abort();
  }, [customer]);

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
            element={
              <MenuPage
                items={items}
                status={status}
                errorMessage={errorMessage}
                onAdd={addToOrder}
              />
            }
          />

          <Route
            path="/item/:id"
            element={
              <ItemPage
                items={items}
                status={status}
                onAdd={addToOrder}
              />
            }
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
