# Assertion patterns

## Contents
- The rule
- Weak vs strong assertions
- Per request type
- Negative tests
- When Maestro cannot see what you need

## The rule
The last `assertVisible` must fail if the feature is broken. Ask: "if the
feature did nothing, would this still pass?" If yes, the assertion is weak.

## Weak vs strong
| Weak (passes even when broken) | Strong |
|---|---|
| A button exists on the page | The product name added is shown in the cart |
| The page title is visible | At least one result contains the searched word |
| An element with a generic id is visible | Name, price and add-to-cart button of the opened product are visible |

## Per request type
- **List shown** (home, search): assert a product-specific element, not only a container.
- **Search**: assert a result that contains the searched term.
- **Detail page**: assert name, price and the main action together.
- **Cart**: assert the same product name that was added, and the quantity.
- **Login (positive)**: assert something only a logged-in user sees.

## Negative tests
Assert the error message AND that the user is not logged in (for example the
"Sign in" link is still visible). Both prove the request.

## When Maestro cannot see what you need
Sometimes the hierarchy exposes only ids, not names. Then:
1. Use the strongest element Maestro does expose.
2. Say in the final answer that the assertion is weaker than requested and why.
3. Do not invent selectors.
