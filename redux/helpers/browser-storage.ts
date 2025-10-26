import { RootState } from "@/redux/store/store";

export const NAME_STATE_LOCAL = 'bsState';
export function loadState() {
  try {
    if (typeof window === 'undefined') {
      return undefined;
    }

    const serializedState = localStorage.getItem(NAME_STATE_LOCAL);
    if (!serializedState) return undefined;
    return JSON.parse(serializedState);
  } catch {
    return undefined;
  }
}

export async function saveState(state: RootState) {
  try {
    if (typeof window === 'undefined') {
      return;
    }

    const serializedState = JSON.stringify(state);
    localStorage.setItem(NAME_STATE_LOCAL, serializedState);
  } catch {
    // Ignore
  }
}
