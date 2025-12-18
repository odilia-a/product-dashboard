const API = import.meta.env.VITE_API_URL;

export async function fetchProducts(page = 1, limit = 10, query = '') {
  const res = await fetch(`${API}/products?_page=${page}&_limit=${limit}${query ? `&q=${query}` : ''}`);
  if (!res.ok) throw new Error('Failed to fetch');
  return res.json();
}

export async function createProduct(data) {
  const res = await fetch(`${API}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function updateProduct(id, data) {
  const res = await fetch(`${API}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  return res.json();
}

export async function deleteProduct(id) {
  await fetch(`${API}/products/${id}`, { method: 'DELETE' });
}
