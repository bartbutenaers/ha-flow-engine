/** Copy a text. Returns if that worked. */
export async function copy(text: string, shown: HTMLElement): Promise<boolean> {
  // Browsers only have this on https and localhost, and many people open Home Assistant
  // with http.
  if (navigator.clipboard) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Not allowed. Try the other way.
    }
  }
  getSelection()?.selectAllChildren(shown);
  return document.execCommand("copy");
}
