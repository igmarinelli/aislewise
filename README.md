# Aislewise

Mobile-first grocery guide. Paste a list, review suggested aisle groups and shop one stop at a time. Common grocery categories are heuristics, not an inventory or floor plan for a specific branch. The list and optional store preferences stay in browser storage.

## GitHub → Cloudflare Pages

Create a **Pages** project using Git integration, not a Worker. Select this repository, production branch `main`, framework preset **None**, build command `exit 0`, build output directory `public`, and leave the root directory at its default. No secrets, bindings or API keys are required. The shipped HTML, CSS, JS, font, icons, headers and asset licenses are already in `public/`.

Test the assigned pages.dev address before adding `aislewise.igma.app` under Custom domains. After connecting Git, pushes to `main` trigger production updates when automatic deployments are enabled. Use a branch for preview deployments.

## Development

Use Node 22+ and Chrome. Run `npm ci`, then `npm run dev`. In a second terminal run `npm test` against localhost:8791. The tests use fresh Chrome profiles, sample lists and mobile viewport sizes. `python3 standalone.py` optionally exports a standalone copy for local review; Pages does not need it.

## Improving aisle groups

In `public/app.js`, keep department IDs stable. Check priority and phrase matching in `recognize` and `identify`, plus trip order in `route`. Add regression cases to `clusters-test.mjs` for ambiguous products, amounts, multiword phrases and food forms. Test an empty browser profile before relying on saved preferences. Use public retailer category labels and observations, not private shopping lists. Research notes live in `research/` and are not served by Pages.
