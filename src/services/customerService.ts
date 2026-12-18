import type {
  Customer,
  CustomerInput,
  CustomerListResponse
} from "../types/customer";

const API_URL = "http://localhost:3001/customers";

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  const response = await fetch(url, options);

  if (!response.ok) {
    throw new Error("Request failed (" + response.status + ").");
  }

  return response.json() as Promise<T>;
}

export function getCustomers(): Promise<CustomerListResponse> {
  return request<CustomerListResponse>(API_URL);
}

export function getCustomer(id: number): Promise<Customer> {
  return request<Customer>(API_URL + "/" + id);
}

async function checkPan(pan: string, currentId?: number): Promise<void> {
  const matches = await request<CustomerListResponse>(
    API_URL + "?pan=" + encodeURIComponent(pan)
  );

  if (matches.some((customer) => customer.id !== currentId)) {
    throw new Error("PAN already exists.");
  }
}

export async function createCustomer(data: CustomerInput): Promise<Customer> {
  await checkPan(data.pan);
  return request<Customer>(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
}

export async function updateCustomer(id: number, data: CustomerInput): Promise<Customer> {
  await checkPan(data.pan, id);
  return request<Customer>(API_URL + "/" + id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
}

export async function deleteCustomer(id: number): Promise<void> {
  const response = await fetch(API_URL + "/" + id, {
    method: "DELETE"
  });

  if (!response.ok) {
    throw new Error("Unable to delete customer (" + response.status + ").");
  }
}
