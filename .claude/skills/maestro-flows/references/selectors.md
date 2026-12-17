# Selectors

## Contents
- Project priority
- What Maestro offers
- Relative selectors
- Regex and escaping
- What to avoid

## Project priority
1. `id` when the inspected page shows one.
2. A test attribute (data-test, data-testid) only if inspect shows Maestro can see it.
3. Visible text or regex, always in English. Add a short YAML comment saying why no id was used.
4. Coordinates or positional indexes only if nothing else exists. Say so in the final answer.

Maestro's own docs lean the other way (visible text first, `id` for icons,
images and localized apps). The project rule is stricter on purpose: ids do
not change with the page language.

## What Maestro offers
- `text`: visible text (on web). Regex by default.
- `id`: matches the element id. Regex too.
- `index`: 0-based pick among several matches.
- `point`: coordinates, percentage or pixels.
- `css`: web only, standard CSS selector, no regex. Not verified on this site; only use it if inspect shows it works.
- State filters: `enabled`, `checked`, `focused`, `selected`.
- Combining attributes is an AND.

```yaml
- tapOn:
    id: submit_button
    enabled: true     # useful when the button waits for validation
```

## Relative selectors
`below`, `above`, `leftOf`, `rightOf` use screen position, not adjacency.
`childOf`, `containsChild`, `containsDescendants` use structure.
Combine them with another attribute, never alone.

```yaml
- assertVisible:
    id: product-card
    containsDescendants:
      - text: ".*Pliers.*"
```

## Regex and escaping
Text is a regex, so `.*Pliers.*` matches a longer string. Escape `$` and `[`
with a backslash when you want them literally.

## What to avoid
- Positional selectors (`index`, `point`, `below` alone) without another attribute.
- Anchoring on text that changes (prices, counts, product names).
- Text in a language other than English.
