export async function api(path, options = {}) {
  const response = await fetch(path, {
    ...options,
    headers: options.body instanceof FormData
      ? options.headers
      : { 'Content-Type': 'application/json', ...(options.headers || {}) }
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || 'Something went wrong.');
  return data;
}

export const post = (path, body, token) => api(path, {
  method: 'POST',
  body: JSON.stringify(body),
  headers: token ? { Authorization: `Bearer ${token}` } : undefined
});
