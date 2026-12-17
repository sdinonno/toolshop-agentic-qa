# Practice Software Testing (Toolshop): site notes

Site: https://practicesoftwaretesting.com

These notes come from inspecting the site with Maestro. They can go stale, so
re-inspect before relying on them.

## Language
- The browser can load the site in Spanish, so the language must be forced.
- Language selector: id `language`. Its options have no id; use the text `EN`.
- "Home" is the English menu entry, so it is a good "already in English" check.

```yaml
- extendedWaitUntil:
    visible:
      id: "language"
    timeout: 15000
- runFlow:
    when:
      notVisible: "Home"
    commands:
      - tapOn:
          id: "language"
      # No id on the language options, so English text is used.
      - tapOn: "EN"
      - extendedWaitUntil:
          visible: "Home"
          timeout: 10000
```

## Known ids
- `language`: language selector.
- `Compare`: compare button on each product card (English). It is localized, so
  it is only valid after forcing English.
- `btn-add-to-cart`: add to cart on the product detail page.
- `cart`: cart link in the header.
- `Login`: login submit button.

## Behaviour
- Product cards render on scroll; until then they are skeletons. Scroll, then wait.
- Cart and chosen language persist between runs. Start with `clearState`.
- Maestro did not expose `data-test` attributes or product names in the card hierarchy.

## Known limits
- A product card cannot be proven by name without hardcoding one. Prefer an
  element that exists on every card and say in the final answer that the proof
  is weaker than "a product name is visible".
