import { Link } from "react-router-dom";
import { formatCustomerId } from "../types/customer";
import type { Customer } from "../types/customer";

interface CustomerListProps {
  customers: Customer[];
  onDelete: (id: number) => void;
}

export default function CustomerList({ customers, onDelete }: CustomerListProps) {
  if (customers.length === 0) {
    return <p className="notice">No customers found.</p>;
  }

  return (
    <div>
      <p className="mobile-hint">Swipe across the table to see all columns and actions.</p>
      <div className="table-wrap" role="region" aria-label="Customer table" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th>Customer ID</th>
              <th>Name</th>
              <th>PAN</th>
              <th>Mobile Number</th>
              <th>Email</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((customer) => (
              <tr key={customer.id}>
                <td>{formatCustomerId(customer.id)}</td>
                <td>{customer.name}</td>
                <td>{customer.pan}</td>
                <td>{customer.mobile}</td>
                <td>{customer.email}</td>
                <td>
                  <span className={customer.status === "Active" ? "active" : "inactive"}>
                    {customer.status}
                  </span>
                </td>
                <td>
                  <div className="actions">
                    <Link to={"/customers/" + customer.id}>View</Link>
                    <Link to={"/customers/" + customer.id + "/edit"}>Edit</Link>
                    <button
                      className="danger-text"
                      onClick={() => onDelete(customer.id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
