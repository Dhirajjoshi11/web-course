// The footer.

import { use } from 'react';
import { CustomerContext } from '../CustomerContext';

export default function Footer() {
  const customer = use(CustomerContext);

  return (
    <footer>
      <p>
        Leipomo-kahvila Voisilmä is a bakery café in Seinäjoki.
        Menu from the course API, customer number {customer}.
      </p>
    </footer>
  );
}