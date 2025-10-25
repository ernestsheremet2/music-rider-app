import { RootState } from "src/redux/store/store";

export const NAME_STATE_LOCAL = 'bsState';
export function loadState() {
  try {
    const serializedState = localStorage.getItem(NAME_STATE_LOCAL);
    if (!serializedState) return undefined;
    return JSON.parse(serializedState);
  } catch (e) {
    return undefined;
  }
}

export async function saveState(state: RootState) {
  try {
    const serializedState = JSON.stringify(state);
    localStorage.setItem(NAME_STATE_LOCAL, serializedState);
  } catch (e) {
    // Ignore
  }
}
