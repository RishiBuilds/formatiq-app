export const HISTORY_LIMIT = 100;

export type HistoryState = {
  past: string[];
  present: string;
  future: string[];
};

export function createHistory(present = ""): HistoryState {
  return { past: [], present, future: [] };
}

export function pushHistory(state: HistoryState, next: string): HistoryState {
  if (next === state.present) return state;

  return {
    past: [...state.past, state.present].slice(-HISTORY_LIMIT),
    present: next,
    future: [],
  };
}

export function undoHistory(state: HistoryState): HistoryState {
  const previous = state.past.at(-1);
  if (previous === undefined) return state;

  return {
    past: state.past.slice(0, -1),
    present: previous,
    future: [state.present, ...state.future],
  };
}

export function redoHistory(state: HistoryState): HistoryState {
  const [next, ...future] = state.future;
  if (next === undefined) return state;

  return {
    past: [...state.past, state.present],
    present: next,
    future,
  };
}