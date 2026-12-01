import { describe, expect, it } from "vitest";
import { describeNoteDraft } from "../index";
import { MAX_NOTE_LENGTH } from "~/lib/notes";

describe("describeNoteDraft", () => {
  it("is blank and cannot be saved when there is no note and no text", () => {
    expect(describeNoteDraft("", null)).toEqual({
      length: 0,
      limit: MAX_NOTE_LENGTH,
      overLimit: false,
      status: "blank",
      canSave: false,
    });
  });

  it("is unsaved and can be saved once the Student types a first note", () => {
    const draft = describeNoteDraft("Generics are like parameters", null);
    expect(draft.status).toBe("unsaved");
    expect(draft.canSave).toBe(true);
    expect(draft.length).toBe(28);
  });

  it("is saved and has nothing to save when the text matches the saved note", () => {
    const draft = describeNoteDraft("Remember unions", "Remember unions");
    expect(draft.status).toBe("saved");
    expect(draft.canSave).toBe(false);
  });

  it("is unsaved after the Student edits a saved note", () => {
    const draft = describeNoteDraft("Remember unions!", "Remember unions");
    expect(draft.status).toBe("unsaved");
    expect(draft.canSave).toBe(true);
  });

  it("cannot save whitespace, which the action would reject", () => {
    const draft = describeNoteDraft("   \n ", "Remember unions");
    expect(draft.status).toBe("unsaved");
    expect(draft.canSave).toBe(false);
  });

  it("accepts a note exactly at the limit", () => {
    const draft = describeNoteDraft("a".repeat(MAX_NOTE_LENGTH), null);
    expect(draft.overLimit).toBe(false);
    expect(draft.canSave).toBe(true);
  });

  it("flags a note one character over the limit and will not save it", () => {
    const draft = describeNoteDraft("a".repeat(MAX_NOTE_LENGTH + 1), null);
    expect(draft.overLimit).toBe(true);
    expect(draft.canSave).toBe(false);
  });

  it("is saved when the text differs from the saved note only by surrounding whitespace, which the save trims", () => {
    const draft = describeNoteDraft("Remember unions\n", "Remember unions");
    expect(draft.status).toBe("saved");
    expect(draft.canSave).toBe(false);
  });

  it("counts the text the save would keep, not surrounding whitespace", () => {
    const draft = describeNoteDraft(` ${"a".repeat(MAX_NOTE_LENGTH)}\n`, null);
    expect(draft.length).toBe(MAX_NOTE_LENGTH);
    expect(draft.overLimit).toBe(false);
    expect(draft.canSave).toBe(true);
  });
});
