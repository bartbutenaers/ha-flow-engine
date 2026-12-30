/**
 * Knows if a page is wide enough for a window next to a node.
 *
 * It looks at the page and not at the screen, because the menu of Home Assistant can be
 * open or closed. On a page that is too small, everything stays in the sidebar.
 */

import type { ReactiveController, ReactiveControllerHost } from "lit";

/** Pixels for a node, the window, and our own sidebar next to it. */
const ENOUGH = 1040;

export class Roomy implements ReactiveController {
  yes = false;
  private _host: ReactiveControllerHost & Element;
  private _resize = new ResizeObserver(() => {
    const yes = this._host.getBoundingClientRect().width >= ENOUGH;
    if (yes === this.yes) return;
    this.yes = yes;
    this._host.requestUpdate();
  });

  constructor(host: ReactiveControllerHost & Element) {
    this._host = host;
    host.addController(this);
  }

  hostConnected(): void {
    this._resize.observe(this._host);
  }

  hostDisconnected(): void {
    this._resize.disconnect();
  }
}
