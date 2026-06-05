const AUTH_HEADER_KEYS = ['access-token', 'client', 'uid', 'expiry', 'token-type'];

export const persistAuthHeaders = (headers: Headers) => {
  AUTH_HEADER_KEYS.forEach((key) => {
    const value = headers.get(key);
    if (value) {
      localStorage.setItem(key, value);
      localStorage.setItem(`auth:${key}`, value);
    }
  });
};

export const clearAuthHeaders = () => {
  AUTH_HEADER_KEYS.forEach((key) => {
    localStorage.removeItem(key);
    localStorage.removeItem(`auth:${key}`);
  });
  localStorage.removeItem('authHeaders');
};

export const currentAuthHeaders = () => AUTH_HEADER_KEYS.reduce<Record<string, string>>((headers, key) => {
  const value = localStorage.getItem(key) || localStorage.getItem(`auth:${key}`);
  if (value) headers[key] = value;
  return headers;
}, {});

export const signOut = async () => {
  try {
    await fetch('/api/auth/sign_out', { method: 'DELETE', headers: currentAuthHeaders() });
  } catch (_error) {
    // The local session should still be cleared if the network request fails.
  }
  clearAuthHeaders();
};
