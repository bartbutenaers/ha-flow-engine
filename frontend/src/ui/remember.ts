/** Small choices of one person in one browser, such as what is shown on the drawing. */

const PREFIX = "flow-panel-";

/** `usual` is for who never chose. */
export function recall(name: string, usual: string[] = []): string[] {
  try {
    const saved = localStorage.getItem(PREFIX + name);
    const value: unknown = saved === null ? usual : JSON.parse(saved);
    return Array.isArray(value) ? value.map(String) : usual;
  } catch {
    // Some browsers refuse this in private mode. Then it starts the same every time.
    return usual;
  }
}

export function remember(name: string, values: string[]): void {
  try {
    localStorage.setItem(PREFIX + name, JSON.stringify(values));
  } catch {
    // Not worth a message.
  }
}
