export const money = (value: unknown) => {
  if (typeof value === 'string' && value.trim().startsWith('$')) return value;
  const number = Number(value ?? 0);
  return number.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
};

export const dateShort = (value: unknown) => {
  const text = String(value ?? '');
  if (!text) return '';
  const date = new Date(text);
  if (Number.isNaN(date.getTime())) return text;
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const categoryName = (record: any) => record?.category?.name ?? record?.category_name ?? record?.category ?? 'Uncategorized';
export const userName = (record: any) => record?.user?.name ?? record?.user?.nickname ?? record?.user?.email ?? record?.user_name ?? 'Current user';
export const roleName = (record: any) => record?.role?.name ?? record?.role_name ?? record?.role ?? 'member';
export const initialsFor = (user: any) => {
  const source = user?.name || user?.nickname || user?.email || 'ExpenseFlow';
  return String(source)
    .split(/\s+|@/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'EF';
};

export const parseAmount = (value: string) => Number(String(value || '0').replace(/[^0-9.-]/g, '')) || 0;

export const statusLabel = (value: unknown) => String(value ?? '').replace(/_/g, ' ') || 'active';
