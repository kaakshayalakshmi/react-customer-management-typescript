import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import CustomerList from "../components/CustomerList";
import CustomerForm from "../components/CustomerForm";
import CustomerView from "../components/CustomerView";
import ConfirmDelete from "../components/ConfirmDelete";
import { useCustomers, useCustomer } from "../hooks/useCustomers";
import { createCustomer, updateCustomer, deleteCustomer } from "../services/customerService";
import { formatCustomerId } from "../types/customer";
import type { CustomerInput } from "../types/customer";

export default function CustomerManagement() {
  const { customers, loading, error, refresh } = useCustomers();
  const [search, setSearch] = useState("");
  const [deleteId, setDeleteId] = useState<number | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  const query = search.trim().toLowerCase();
  const filteredCustomers = customers.filter((customer) =>
    formatCustomerId(customer.id).toLowerCase().includes(query) ||
    String(customer.id).includes(query) ||
    customer.name.toLowerCase().includes(query) ||
    customer.pan.toLowerCase().includes(query)
  );
  const selectedCustomer = customers.find((customer) => customer.id === deleteId);

  async function handleDelete() {
    if (deleteId === null || deleting) return;
    setDeleting(true);
    setDeleteError("");

    try {
      await deleteCustomer(deleteId);
      setDeleteId(null);
      await refresh();
    } catch (err) {
      setDeleteError(err instanceof Error ? err.message : "Unable to delete customer.");
    } finally {
      setDeleting(false);
    }
  }

  return (
    <section className="card">
      <div className="toolbar">
        <div>
          <h2>Customers</h2>
          <p className="muted">{customers.length} {customers.length === 1 ? "customer" : "customers"}</p>
        </div>
        <Link className="button primary" to="/customers/new">+ Add Customer</Link>
      </div>
      <label htmlFor="search">Search customers</label>
      <input
        id="search"
        className="search"
        value={search}
        placeholder="Search by customer ID, name or PAN"
        onChange={(event) => setSearch(event.target.value)}
      />

      {selectedCustomer && (
        <ConfirmDelete
          customer={selectedCustomer}
          deleting={deleting}
          onConfirm={handleDelete}
          onCancel={() => {
            setDeleteId(null);
            setDeleteError("");
          }}
        />
      )}
      {deleteError && <p className="error" role="alert">{deleteError}</p>}
      {loading ? (
        <p role="status">Loading customers...</p>
      ) : error ? (
        <div role="alert">
          <p className="error">{error}</p>
          <button onClick={refresh}>Retry</button>
        </div>
      ) : (
        <CustomerList
          customers={filteredCustomers}
          onDelete={(id) => {
            if (!deleting) {
              setDeleteId(id);
              setDeleteError("");
            }
          }}
        />
      )}
    </section>
  );
}

export function CreateCustomerPage() {
  const navigate = useNavigate();

  async function handleSave(data: CustomerInput) {
    await createCustomer(data);
    navigate("/customers");
  }

  return <CustomerForm onSave={handleSave} onCancel={() => navigate("/customers")} />;
}

export function CustomerDetailsPage({ editing = false }: { editing?: boolean }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const { customer, loading, error } = useCustomer(Number(id));

  if (loading) return <p role="status">Loading customer...</p>;
  if (error || !customer) {
    return (
      <section className="card">
        <p className="error" role="alert">{error || "Customer not found."}</p>
        <Link to="/customers">Back to customers</Link>
      </section>
    );
  }

  async function handleSave(data: CustomerInput) {
    await updateCustomer(Number(id), data);
    navigate("/customers");
  }

  return editing ? (
    <CustomerForm
      key={customer.id}
      customer={customer}
      onSave={handleSave}
      onCancel={() => navigate("/customers")}
    />
  ) : (
    <CustomerView customer={customer} />
  );
}
