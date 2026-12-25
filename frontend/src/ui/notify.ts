/** Show a short message at the bottom, as Home Assistant does everywhere. */
export function notify(from: EventTarget, message: string): void {
  from.dispatchEvent(
    new CustomEvent("hass-notification", {
      detail: { message },
      bubbles: true,
      composed: true,
    })
  );
}
