/**
 * Remembers small choices in this browser, such as if the minimap is shown. They are
 * not worth keeping in Home Assistant.
 */

const PREFIX = "flow-panel-";

/** Return what was remembered. `usual` is for somebody who never chose anything. */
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
    // The choice is forgotten then, which is not worth a message.
  }
}
