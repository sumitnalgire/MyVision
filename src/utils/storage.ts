import { createDefaultState } from '../data/content';
import { AppState } from '../types';
import { validateImportedBackup } from './calculations';

export const STORAGE_KEY = 'my2027vision_state_v1';

export function loadAppState(): AppState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw);
    const validated = validateImportedBackup(parsed);
    return validated || createDefaultState();
  } catch {
    return createDefaultState();
  }
}

export function saveAppState(state: AppState): boolean {
  try {
    const payload: AppState = {
      ...state,
      lastSavedAt: new Date().toISOString(),
    };
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    return true;
  } catch {
    return false;
  }
}

export function clearAppState(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage removal errors
  }
}
