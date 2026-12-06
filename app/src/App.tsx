
// The top of the app.

import { CUSTOMER } from './config';
import { CustomerContext } from './CustomerContext';
import Shop from './Shop';

export default function App() {
  return (
    <CustomerContext value={CUSTOMER}>
      <Shop />
    </CustomerContext>
  );
}
