import { randomUUID } from 'crypto';

export function generateShortCode(length = 6): string {
  const chars =
    'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  const uuid = randomUUID().replace(/-/g, '');

  const shortCode = Array.from({ length }, (_, i) => {
    const hexPair = uuid.slice(i * 2, i * 2 + 2);
    const decimal = parseInt(hexPair, 16);
    return chars[decimal % chars.length];
  }).join('');

  return shortCode;
}
