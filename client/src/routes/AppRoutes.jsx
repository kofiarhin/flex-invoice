import { Routes, Route } from 'react-router-dom';
import CreateInvoicePage from '../pages/CreateInvoicePage';

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<CreateInvoicePage />} />
    </Routes>
  );
}

export default AppRoutes;
