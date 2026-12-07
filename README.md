# SupplierLens

An independent React 18 + TypeScript learning project: a fictional supplier directory. The goal is to build a searchable dashboard and comparison experience while practicing typed components, state, testing and pull requests. No real supplier data or external API is used. This is not affiliated with USMEXA or any employer.

## Current starter features
- Responsive supplier cards and typed sample records.
- Verified-only checkbox and result count.
- Unknown-data formatting with sample Vitest tests.
- GitHub Actions configuration for type-checking, production build and tests.

Search, category/location filters, selection, comparison, persistence and deployment are **not yet implemented**. See [PROJECT_TASKS.md](PROJECT_TASKS.md).

## Run locally
Install Node.js 22.12+ (Node 22 LTS recommended), Git and a code editor. In the project folder:

```sh
npm install
npm run dev
```

Open the localhost address printed by Vite. Commit the generated `package-lock.json` to make `npm ci` reproducible. Do not commit `node_modules`, `dist`, or credentials.

```sh
npm test
npm run build
npm run preview
```

## Structure
- `src/types.ts`: TypeScript data contract, with explicit null for missing data.
- `src/data/suppliers.ts`: six fictional records.
- `src/components/SupplierCard.tsx`: reusable card with typed props.
- `src/App.tsx`: state and directory filtering.
- `src/utils/format.ts` and `.test.ts`: reusable formatting logic and tests.
- `src/styles.css`: responsive, plain CSS.
- `.github/workflows/ci.yml`: checks on pushes and pull requests.

## Portfolio checklist
Complete the tickets, add your own tests, and write about what you learned. Add your own screenshot and deployment link after the app is working. Describe AI assistance accurately, including starter scaffolding, and be able to explain and modify the code yourself.
