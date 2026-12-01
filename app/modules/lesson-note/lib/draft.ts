import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type NoteDraftStatus = "blank" | "unsaved" | "saved";

export type NoteDraft = {
  length: number;
  limit: number;
  overLimit: boolean;
  status: NoteDraftStatus;
  canSave: boolean;
};

export function describeDraft(
  draft: string,
  savedBody: string | null
): NoteDraft {
  const overLimit = draft.length > MAX_NOTE_LENGTH;
  const blank = draft.trim().length === 0;
  const status: NoteDraftStatus =
    draft === (savedBody ?? "") ? (savedBody ? "saved" : "blank") : "unsaved";

  return {
    length: draft.length,
    limit: MAX_NOTE_LENGTH,
    overLimit,
    status,
    // The action rejects a blank or over-long body, so the button says so first.
    canSave: status === "unsaved" && !blank && !overLimit,
  };
}
