import { describeDraft } from "./lib/draft";

export type { NoteDraft, NoteDraftStatus } from "./lib/draft";

/**
 * What the lesson note editor shows for the text in the box, given the note
 * last saved (`null` when there is none): the character count against the
 * limit, whether the text is saved, and whether Save would be accepted.
 */
export function describeNoteDraft(draft: string, savedBody: string | null) {
  return describeDraft(draft, savedBody);
}
