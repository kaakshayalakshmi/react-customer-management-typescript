import { useEffect, useRef, useState } from "react";
import type { FormEvent } from "react";
import type { Customer, CustomerInput } from "../types/customer";

interface CustomerFormProps {
  customer?: Customer;
  onSave: (data: CustomerInput) => Promise<void>;
  onCancel: () => void;
}

export default function CustomerForm({ customer, onSave, onCancel }: CustomerFormProps) {
  const [form, setForm] = useState<CustomerInput>({
    name: customer?.name ?? "",
    pan: customer?.pan ?? "",
    mobile: customer?.mobile ?? "",
    email: customer?.email ?? "",
    dob: customer?.dob ?? "",
    address: customer?.address ?? "",
    status: customer?.status ?? "Active"
  });
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerInput, string>>>({});
  const [saving, setSaving] = useState(false);
  const [serverError, setServerError] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    nameRef.current?.focus();
  }, []);

  function handleChange(name: Exclude<keyof CustomerInput, "status">, value: string) {
    setForm({ ...form, [name]: name === "pan" ? value.toUpperCase() : value });
    setErrors({ ...errors, [name]: "" });
    setServerError("");
  }

  function validate() {
    const nextErrors: typeof errors = {};

    if (!/^[A-Za-z ]{3,}$/.test(form.name.trim()) ||
        form.name.replace(/ /g, "").length < 3) {
      nextErrors.name = "Enter at least 3 letters.";
    }
    if (!/^[A-Z]{5}\d{4}[A-Z]$/.test(form.pan)) {
      nextErrors.pan = "Enter PAN in ABCDE1234F format.";
    }
    if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      nextErrors.mobile = "Enter a valid 10-digit mobile number.";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Enter a valid email address.";
    }
    const today = new Date();
    const birth = new Date(form.dob + "T00:00:00");
    const adultDate = new Date(today.getFullYear() - 18, today.getMonth(), today.getDate());
    if (!form.dob || isNaN(birth.getTime()) || birth > adultDate) {
      nextErrors.dob = "Customer must be at least 18 years old.";
    }
    if (!form.address.trim()) {
      nextErrors.address = "Address is required.";
    }

    return nextErrors;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;

    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSaving(true);
    setServerError("");
    try {
      await onSave(form);
    } catch (err) {
      const message = err instanceof Error ? err.message : "Unable to save customer.";
      if (message === "PAN already exists.") {
        setErrors({ pan: message });
      } else {
        setServerError(message);
      }
    } finally {
      setSaving(false);
    }
  }

  const fields = [
    { name: "name", label: "Full Name", type: "text" },
    { name: "pan", label: "PAN", type: "text" },
    { name: "mobile", label: "Mobile Number", type: "tel" },
    { name: "email", label: "Email", type: "email" },
    { name: "dob", label: "Date of Birth", type: "date" },
    { name: "address", label: "Address", type: "text" }
  ] as const;

  return (
    <form className="card" onSubmit={handleSubmit} noValidate>
      <h2>{customer ? "Edit Customer" : "Create Customer"}</h2>
      <fieldset disabled={saving}>
        <div className="form-grid">
          {fields.map(({ name, label, type }) => (
            <div className="field" key={name}>
              <label htmlFor={name}>{label}</label>
              <input
                id={name}
                name={name}
                type={type}
                value={form[name]}
                ref={name === "name" ? nameRef : undefined}
                onChange={(event) => handleChange(name, event.target.value)}
                aria-invalid={!!errors[name]}
                aria-describedby={errors[name] ? name + "-error" : undefined}
                required
              />
              {errors[name] && <span id={name + "-error"} className="error">{errors[name]}</span>}
            </div>
          ))}
          <div className="field">
            <label htmlFor="status">Status</label>
            <select
              id="status"
              value={form.status}
              onChange={(event) => setForm({
                ...form,
                status: event.target.value === "Inactive" ? "Inactive" : "Active"
              })}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </div>
      </fieldset>
      {serverError && <p className="error" role="alert">{serverError}</p>}
      <div className="form-actions">
        <button type="button" onClick={onCancel} disabled={saving}>Cancel</button>
        <button type="submit" className="primary" disabled={saving}>
          {saving ? "Saving..." : "Save Customer"}
        </button>
      </div>
    </form>
  );
}
