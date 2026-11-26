export function parseDateBR(text: string): string | null {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text);
  if (!match) return null;
  const d = Number(match[1]), m = Number(match[2]), y = Number(match[3]);
  const date = new Date(y, m - 1, d);
  if (y < 1900 || date.getFullYear() !== y || date.getMonth() !== m - 1 || date.getDate() !== d) return null;
  const today = new Date(); today.setHours(23,59,59,999);
  if (date > today) return null;
  return `${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
}
export function formatDateBR(iso: string): string {
  const [y,m,d] = iso.split('-'); return `${d}/${m}/${y}`;
}
export function expirationDate(iso: string, months: number): Date | null {
  if (months <= 0) return null;
  const [y,m,d] = iso.split('-').map(Number);
  const first = new Date(y,m-1,1);
  first.setMonth(first.getMonth()+months);
  const last = new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
  return new Date(first.getFullYear(),first.getMonth(),Math.min(d,last));
}
export function warrantyStatus(iso: string, months: number): 'active'|'expired'|'none' {
  const expiry = expirationDate(iso,months);
  if (!expiry) return 'none';
  const today = new Date(); today.setHours(0,0,0,0);
  return expiry >= today ? 'active' : 'expired';
}
export function money(value: number) { return value.toLocaleString('pt-BR',{style:'currency',currency:'BRL'}); }
export function parseMoney(input: string): number | null {
  const raw = input.trim(); if (!raw) return 0;
  const cleaned = raw.replace(/\s/g,'');
  if (!/^[\d.,]+$/.test(cleaned)) return null;
  const normalized = cleaned.includes(',') ? cleaned.replace(/\./g,'').replace(',','.') : cleaned;
  const result = Number(normalized); return Number.isFinite(result) && result >= 0 ? result : null;
}
