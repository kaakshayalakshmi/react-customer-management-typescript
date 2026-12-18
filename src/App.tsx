import { BrowserRouter, Link, Navigate, Route, Routes } from "react-router-dom";
import CustomerManagement, {
  CreateCustomerPage,
  CustomerDetailsPage
} from "./pages/CustomerManagement";
import "./App.css";

export default function App() {
  return (
    <BrowserRouter>
      <header>
        <Link to="/customers">Customer Management</Link>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Navigate to="/customers" replace />} />
          <Route path="/customers" element={<CustomerManagement />} />
          <Route path="/customers/new" element={<CreateCustomerPage />} />
          <Route path="/customers/:id" element={<CustomerDetailsPage />} />
          <Route path="/customers/:id/edit" element={<CustomerDetailsPage editing />} />
          <Route path="*" element={<Navigate to="/customers" replace />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}
