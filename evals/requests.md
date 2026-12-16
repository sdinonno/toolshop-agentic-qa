# Evaluation requests

Run each request with the subagent, then fill evals/results.md.
Success means the flow passes AND its last assertion really proves the request.

| # | Request | The final assertion must prove |
|---|---------|--------------------------------|
| 1 | Home page shows products | At least one product name is visible |
| 2 | Search for "hammer" | Results contain a product with "Hammer" in its name |
| 3 | Open a product detail page | Product name, price and an add-to-cart button are visible |
| 4 | Add a product to the cart | The cart shows the same product name that was added |
| 5 | Login with wrong credentials (negative test) | An error message is visible and the user is not logged in |

Site: https://practicesoftwaretesting.com

All flows must force the page language to English at the start.
