'use client';

import { STORAGE_PREFIX } from './constants';

const FAV_KEY = `${STORAGE_PREFIX}favorites`;
const HISTORY_KEY = `${STORAGE_PREFIX}history`;
const MAX_HISTORY = 10;

function safeGet(key: string): string[] {
  try {
    if (typeof window === 'undefined') return [];
    const raw = window.localStorage.getItem(key);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === 'string') : [];
  } catch {
    return [];
  }
}

function safeSet(key: string, value: string[]): void {
  try {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem(key, JSON.stringify(value));
    window.dispatchEvent(new CustomEvent('trip:favorites-changed'));
  } catch {
    /* localStorage 被禁用时静默降级 */
  }
}

export function getFavorites(): string[] {
  return safeGet(FAV_KEY);
}

export function isFavorite(slug: string): boolean {
  return getFavorites().includes(slug);
}

export function toggleFavorite(slug: string): boolean {
  const list = getFavorites();
  const next = list.includes(slug) ? list.filter((s) => s !== slug) : [...list, slug];
  safeSet(FAV_KEY, next);
  return next.includes(slug);
}

export function getHistory(): string[] {
  return safeGet(HISTORY_KEY);
}

export function pushHistory(slug: string): void {
  const list = getHistory().filter((s) => s !== slug);
  list.unshift(slug);
  safeSet(HISTORY_KEY, list.slice(0, MAX_HISTORY));
}

export function clearFavorites(): void {
  safeSet(FAV_KEY, []);
}