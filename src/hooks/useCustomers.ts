import { useCallback, useEffect, useState } from "react";
import { getCustomer, getCustomers } from "../services/customerService";
import type { Customer } from "../types/customer";

export function useCustomers() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const refresh = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      setCustomers(await getCustomers());
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load customers.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  return { customers, loading, error, refresh };
}

export function useCustomer(id: number) {
  const [customer, setCustomer] = useState<Customer | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCustomer() {
      setLoading(true);
      setError("");
      setCustomer(null);

      try {
        if (!Number.isInteger(id) || id < 1) {
          throw new Error("Invalid customer ID.");
        }
        const data = await getCustomer(id);
        if (active) setCustomer(data);
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Unable to load customer.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    void loadCustomer();

    return () => {
      active = false;
    };
  }, [id]);

  return { customer, loading, error };
}
