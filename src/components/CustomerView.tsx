import { Link } from "react-router-dom";
import { formatCustomerId } from "../types/customer";
import type { Customer } from "../types/customer";

interface CustomerViewProps {
  customer: Customer;
}

export default function CustomerView({ customer }: CustomerViewProps) {
  const details = [
    ["Customer ID", formatCustomerId(customer.id)],
    ["Full Name", customer.name],
    ["PAN", customer.pan],
    ["Mobile Number", customer.mobile],
    ["Email", customer.email],
    ["Date of Birth", customer.dob],
    ["Address", customer.address],
    ["Status", customer.status]
  ];

  return (
    <section className="card">
      <h2>Customer Details</h2>
      <dl className="form-grid details">
        {details.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="form-actions">
        <Link className="button" to="/customers">Back</Link>
        <Link className="button primary" to={"/customers/" + customer.id + "/edit"}>
          Edit Customer
        </Link>
      </div>
    </section>
  );
}
