# Learning roadmap / GitHub issue ideas

Treat each ticket as a separate branch and pull request. The starter is intentionally incomplete. Work through each change yourself and explain why it works. The estimates are flexible.

## 1. Search suppliers (2 hours)
Branch: `feat/supplier-search`
- Add a controlled input using `useState<string>('')` in `App.tsx`.
- Extract a pure search/filter function to `src/utils/filterSuppliers.ts`.
- Search name, product names and location, ignoring case and surrounding spaces.
- Combine search with the verified-only checkbox.
- Acceptance: empty query shows all six (unless verified-only is checked); " bearings " returns two; nonsense shows zero and an empty-state message; no guessing or mutating source data.
- Add Vitest tests for empty, trimmed/case-insensitive, no-result and combined filters.

## 2. Category and location filters (2 hours)
Branch: `feat/category-location-filters`
- Add labeled selects with an All option; derive choices from demo data.
- Combine selections with search and verified-only using AND logic.
- Add a reset button and test combinations. Keep the results count accurate.

## 3. Compare suppliers (3–4 hours)
Branch: `feat/supplier-comparison`
- Use `useState<string[]>([])` for selected IDs. Pass typed callback props into SupplierCard.
- Add a toggle button with `aria-pressed` to each card. Support up to three distinct suppliers and removing them.
- Create `ComparisonTable.tsx` with columns per selected supplier and rows for category, lead time, certification and illustrative price. Keep null values as Unknown.
- Preserve selections when filters change. Do not rank unlike products by price.
- Acceptance: no duplicate selections, maximum of three, can remove any selected supplier, empty comparison explains how to start, table handles missing values and narrow screens.

## 4. Add tests and polish (2–3 hours)
Branch: `test/directory-and-comparison`
- Run `npm test` and `npm run build` until green.
- Add tests for selection limits, duplicate prevention, removal, filter combinations and null formatting.
- Optional UI tests: install React Testing Library, DOM Testing Library and jsdom; configure Vitest for jsdom. Test keyboard-accessible controls and visible changes.
- Test at narrow and wide screen sizes and with keyboard only. Add a screenshot to README.

## 5. Publish your own working demo (1–2 hours)
- Create an empty public `supplier-lens` repo on GitHub. After installing and testing locally, push the starter as your first commit, then implement tickets on branches and merge via PRs after checking CI.
- When ready, deploy using a static hosting provider such as Vercel (Vite framework; build `npm run build`; output `dist`). Add the live link and a screenshot to README.
- Describe the work truthfully in your application. Mention that this started from an AI-assisted scaffold and be ready to explain your own contributions.

## Optional next version (after the core works)
- Replace local data with a mock-first API module, then implement a Python FastAPI endpoint with typed validation and tests.
- Add PostgreSQL, persistence, and migrations only when the API is working.
- Add English/Spanish translations, Tailwind CSS, and sort controls as separate tickets.

## Interview practice
Explain props vs state; why IDs are stable keys; how TypeScript represents unknown values; why filtered results are derived rather than duplicated state; how you tested edge cases; and what happens in a GitHub PR when CI fails.
