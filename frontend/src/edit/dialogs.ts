/** What Home Assistant has an editor for, and a dialog to add one. */
export const DIALOGS = ["trigger", "condition", "action"] as const;
export type Dialog = (typeof DIALOGS)[number];
