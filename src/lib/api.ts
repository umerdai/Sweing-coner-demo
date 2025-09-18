export const apiBase = import.meta.env.VITE_API_BASE_URL || '';

export async function fetchProducts(query = '') {
  const url = apiBase + '/products' + (query ? `?${query}` : '');
  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch products');
  return res.json();
}

export async function fetchProduct(key: string) {
  const res = await fetch(`${apiBase}/products/${key}`);
  if (!res.ok) throw new Error('Failed to fetch product');
  return res.json();
}
