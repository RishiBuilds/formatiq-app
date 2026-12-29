import { describe, expect, it } from "vitest";
import {
  createHistory,
  HISTORY_LIMIT,
  pushHistory,
  redoHistory,
  undoHistory,
} from "./history";

describe("editor history", () => {
  it("supports push, undo, and redo transitions", () => {
    const initial = createHistory("a");
    const step1 = pushHistory(initial, "ab");
    const step2 = pushHistory(step1, "abc");

    const undone = undoHistory(step2);
    expect(undone.present).toBe("ab");
    expect(undone.past).toEqual(["a"]);
    expect(undone.future).toEqual(["abc"]);

    const redone = redoHistory(undone);
    expect(redone.present).toBe("abc");
    expect(redone.past).toEqual(["a", "ab"]);
    expect(redone.future).toEqual([]);
  });

  it("ignores duplicate consecutive states", () => {
    const state = createHistory("same");
    expect(pushHistory(state, "same")).toBe(state);
  });

  it("clears future stack when pushing a new change after undo", () => {
    const state = undoHistory(pushHistory(createHistory("one"), "two"));
    const branched = pushHistory(state, "three");

    expect(branched.present).toBe("three");
    expect(branched.past).toEqual(["one"]);
    expect(branched.future).toEqual([]);
  });

  it("caps the past stack at HISTORY_LIMIT", () => {
    let state = createHistory("0");
    for (let i = 1; i <= HISTORY_LIMIT + 10; i++) {
      state = pushHistory(state, String(i));
    }

    expect(state.past).toHaveLength(HISTORY_LIMIT);
    expect(state.present).toBe(String(HISTORY_LIMIT + 10));
    expect(state.past[0]).toBe("10");
  });

  it("returns the same state when undoing or redoing past boundaries", () => {
    const state = createHistory("only");
    expect(undoHistory(state)).toBe(state);
    expect(redoHistory(state)).toBe(state);
  });
});
