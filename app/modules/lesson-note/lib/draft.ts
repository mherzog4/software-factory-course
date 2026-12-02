import { MAX_NOTE_LENGTH } from "~/lib/notes";

export type NoteDraftStatus = "blank" | "unsaved" | "saved";

export type NoteDraft = {
  length: number;
  limit: number;
  overLimit: boolean;
  status: NoteDraftStatus;
  canSave: boolean;
};

/**
 * What the lesson note editor shows for the text in the box, given the note
 * last saved (`null` when there is none): the character count against the
 * limit, whether the text is saved, and whether Save would be accepted.
 */
export function describeNoteDraft(
  draft: string,
  savedBody: string | null
): NoteDraft {
  // Saving trims the body, so judge the text the save would keep.
  const kept = draft.trim();
  const overLimit = kept.length > MAX_NOTE_LENGTH;
  const status: NoteDraftStatus =
    kept === (savedBody ?? "") ? (savedBody ? "saved" : "blank") : "unsaved";

  return {
    length: kept.length,
    limit: MAX_NOTE_LENGTH,
    overLimit,
    status,
    // The action rejects a blank or over-long body, so the button says so first.
    canSave: status === "unsaved" && kept.length > 0 && !overLimit,
  };
}
