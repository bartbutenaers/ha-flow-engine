/** Small choices of one person in one browser, such as what is shown on the drawing. */

const PREFIX = "flow-panel-";

export function recall(name: string): string[] {
  try {
    const value: unknown = JSON.parse(
      localStorage.getItem(PREFIX + name) ?? "[]"
    );
    return Array.isArray(value) ? value.map(String) : [];
  } catch {
    // Some browsers refuse this in private mode. Then it starts empty every time.
    return [];
  }
}

export function remember(name: string, values: string[]): void {
  try {
    localStorage.setItem(PREFIX + name, JSON.stringify(values));
  } catch {
    // Not worth a message.
  }
}
