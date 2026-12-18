import type { Customer } from "../types/customer";

interface ConfirmDeleteProps {
  customer: Customer;
  deleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ConfirmDelete({
  customer, deleting, onCancel, onConfirm
}: ConfirmDeleteProps) {
  return (
    <section className="confirmation" role="group" aria-labelledby="delete-title">
      <h2 id="delete-title">Delete customer?</h2>
      <p>Are you sure you want to delete {customer.name}? This cannot be undone.</p>
      <div className="form-actions">
        <button onClick={onCancel} disabled={deleting}>Cancel</button>
        <button className="danger" onClick={onConfirm} disabled={deleting}>
          {deleting ? "Deleting..." : "Confirm Delete"}
        </button>
      </div>
    </section>
  );
}
