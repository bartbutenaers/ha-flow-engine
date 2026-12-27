/** Turns the properties in flows.yaml into the values of the form, and back. */

import type { TextKey } from "../../strings/index.ts";
import type { Settings } from "../../types.ts";
import { PROPERTIES } from "./index.ts";
import type { Property, Say } from "./property.ts";

const byName = new Map(PROPERTIES.map((property) => [property.name, property]));

/**
 * Return the values for the form. What is not in flows.yaml gets the default, so that
 * people see what the flow does now.
 */
export function toForm(properties: Settings): Settings {
  const form = { ...properties };
  for (const { name, usual, read } of PROPERTIES) {
    if (name in form) form[name] = read ? read(form[name]) : form[name];
    else if (usual !== undefined) form[name] = usual;
  }
  return form;
}

/**
 * Return the properties for flows.yaml. What is still the default is left out, so that
 * the file stays easy to read.
 */
export function fromForm(old: Settings, form: Settings): Settings {
  const before = toForm(old);
  const result = { ...old };
  for (const key of new Set([...Object.keys(before), ...Object.keys(form)])) {
    const value = form[key];
    if (value === before[key]) continue;
    const { usual, write } = byName.get(key) ?? {};
    const empty = value === undefined || value === null || value === "";
    if (empty || value === usual) delete result[key];
    else result[key] = write ? write(value) : value;
  }
  return result;
}

/** What `ha-form` of Home Assistant has to show. */
export function schemaOf(form: Settings, say: Say) {
  const shown = PROPERTIES.filter((property) => property.shows?.(form) ?? true);
  const field = ({ name, required, selector }: Property) => ({
    name,
    selector: selector(say),
    ...(required && { required }),
  });
  return [
    ...shown.filter(({ more }) => !more).map(field),
    {
      name: "",
      type: "expandable",
      flatten: true,
      title: say("property_more"),
      schema: shown.filter(({ more }) => more).map(field),
    },
  ];
}

export const labelOf = (name: string, say: Say) =>
  // The part with more has a title already.
  name ? say(`property_${name}` as TextKey) : "";
