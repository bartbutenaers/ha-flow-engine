/** Tell the shell of Home Assistant to go to another page. */
export function navigate(path: string, replace = false): void {
  history[replace ? "replaceState" : "pushState"](null, "", path);
  window.dispatchEvent(
    new CustomEvent("location-changed", { detail: { replace } })
  );
}
