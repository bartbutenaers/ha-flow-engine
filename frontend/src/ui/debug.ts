/**
 * Messages in the console of the browser, to find out what goes wrong.
 *
 * They are on when "Debug connection" is on, under Tools > Debug tools. Home Assistant then
 * also shows everything that goes to and from the server, so that is not repeated here.
 */

let isOn = (): boolean => false;

/** Asked for every message, because somebody can switch it while the panel is open. */
export function debugWhen(on: () => boolean): void {
  isOn = on;
}

export function debug(message: string, ...details: unknown[]): void {
  // Not `console.debug`, which browsers hide until people know where to look.
  // eslint-disable-next-line no-console
  if (isOn()) console.log(`Flows: ${message}`, ...details);
}
