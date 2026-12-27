/**
 * Addresses of pages that are not about a flow that exists. They have a `/` in them.
 * The id of a flow is encoded in an address, so it can never be the same.
 */
export const PATHS = {
  new: "-/new",
  import: "-/import",
  together: "-/together",
};

/**
 * The address of the page that shows these flows together. The choice is only in the
 * address. So people can bookmark it, and the back button brings back the one before.
 */
export const togetherPath = (base: string, ids: string[]): string =>
  [base, PATHS.together, ...ids.map(encodeURIComponent)].join("/");

/** The ids of the flows in such an address, or nothing when it is of another page. */
export function idsIn(path: string): string[] | undefined {
  const start = `/${PATHS.together}`;
  if (path !== start && !path.startsWith(`${start}/`)) return undefined;
  const ids = path.slice(start.length).split("/").filter(Boolean);
  return [...new Set(ids.map(decodeURIComponent))];
}
