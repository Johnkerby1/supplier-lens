
# SupplierLens

![CI](https://github.com/Johnkerby1/supplier-lens/actions/workflows/ci.yml/badge.svg?branch=main)
![Deployment](https://github.com/Johnkerby1/supplier-lens/actions/workflows/deploy.yml/badge.svg?branch=main)
![React](https://img.shields.io/badge/React-18-61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6)
![Tests](https://img.shields.io/badge/Unit%20Tests-29-brightgreen)


A responsive supplier discovery and comparison dashboard built with
React and TypeScript.

SupplierLens allows users to search, filter, and compare suppliers
using transparent, structured information. The project demonstrates
modern frontend development, reusable components, type-safe business
logic, automated testing, and continuous integration.


## Live Demonstration

**Live Website:** [Launch SupplierLens](https://johnkerby1.github.io/supplier-lens/)

**Source Code:** [GitHub Repository](https://github.com/Johnkerby1/supplier-lens)

SupplierLens is publicly hosted using GitHub Pages with an
automated CI/CD pipeline powered by GitHub Actions.

Every update to the main branch triggers automated testing,
a production build, and deployment.


## Features

- Dynamic, case-insensitive supplier search.
- Search by supplier name, product, category, and location.
- Combined category, location, and verification filters.
- Dynamically generated dropdown options.
- Reset filters functionality.
- Side-by-side comparison of up to three suppliers.
- Individual supplier removal and clear comparison controls.
- Comparison selections preserved when search filters change.
- Explicit handling of unknown supplier information.
- Responsive desktop and mobile layouts.
- Keyboard-accessible interactive controls.

## Screenshots

### Supplier Dashboard

![Supplier dashboard](docs/screenshots/dashboard.png)

### Search and Advanced Filtering

![Supplier search](docs/screenshots/search.png)

### Side-by-Side Supplier Comparison

![Supplier comparison](docs/screenshots/comparison.png)

### Mobile Layout

<img src="docs/screenshots/mobile.png" alt="Mobile supplier dashboard" width="320">

## Technology Stack

| Technology | Purpose |
|---|---|
| React 18 | Component-based user interface |
| TypeScript | Type-safe application development |
| Vite | Development server and production builds |
| CSS | Responsive styling and accessibility |
| Vitest | Automated unit testing |
| Git | Version control |
| GitHub | Repository and project management |
| GitHub Actions | Continuous integration |

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

```bash
git clone https://github.com/Johnkerby1/supplier-lens.git
cd supplier-lens
npm ci
```

### Run Locally

```bash
npm run dev
```

Open the local URL displayed in the terminal.

Windows PowerShell users can use `npm.cmd` instead of `npm`
if PowerShell execution policies block npm scripts.

### Production Build

```bash
npm run build
```

## Testing and Quality Assurance

Run the automated test suite:

```bash
npm test
```

The project currently contains 29 automated unit tests.

| Test Suite | Tests |
|---|---:|
| Supplier search and advanced filtering | 18 |
| Supplier comparison selection | 8 |
| Supplier data formatting | 3 |
| Total | 29 |

Testing covers:

- Search accuracy and case-insensitive matching.
- Combined filtering and empty results.
- Supplier selection and removal.
- Maximum comparison selection limits.
- Immutable state updates.
- Formatting of known and unknown values.

Additional manual testing covers interface interactions,
mobile responsiveness, and keyboard navigation.

Dependency security can be checked using:

```bash
npm audit
```

GitHub Actions automatically runs the project's configured CI
checks for pushes and pull requests.

## Project Architecture

```text
supplier-lens/
├── .github/
│   └── workflows/
│       └── ci.yml
├── docs/
│   └── screenshots/
├── src/
│   ├── components/
│   │   ├── ComparisonTable.tsx
│   │   └── SupplierCard.tsx
│   ├── data/
│   │   └── suppliers.ts
│   ├── utils/
│   │   ├── comparison.ts
│   │   ├── comparison.test.ts
│   │   ├── filterSuppliers.ts
│   │   ├── filterSupplier.test.ts
│   │   ├── format.ts
│   │   └── format.test.ts
│   ├── App.tsx
│   ├── main.tsx
│   ├── styles.css
│   └── types.ts
├── package.json
├── PROJECT_TASKS.md
├── README.md
├── tsconfig.json
└── vite.config.ts
```

## Engineering Decisions

### Separation of Concerns

Search, filtering, comparison selection, and data formatting
are implemented in reusable utility functions, keeping business
logic separate from UI components.

### Type Safety

TypeScript interfaces and typed component props help maintain
consistent data structures throughout the application.

### State Management

React state manages search queries, filter selections, and
supplier comparison selections. Array updates are performed
immutably to preserve predictable state behavior.

### Data Transparency

Missing information is displayed as Unknown rather than being
estimated or replaced with fabricated values.

### Development Workflow

Features are developed using:

1. GitHub Issues and acceptance criteria.
2. Dedicated feature branches.
3. Conventional Commits.
4. Automated testing.
5. Pull requests and code review.
6. Continuous integration checks.
7. Merging verified changes into the main branch.

## Development Roadmap

- [x] Initial React and TypeScript application.
- [x] Dynamic supplier search.
- [x] Advanced category and location filtering.
- [x] Side-by-side supplier comparison.
- [x] Automated unit testing.
- [x] Final portfolio documentation.
- [x] Public website deployment.

Potential future enhancements include:

- Python and FastAPI backend.
- PostgreSQL database integration.
- Supplier sourcing list uploads.
- Internationalization support.
- User authentication.
- Automated browser and component testing.

## Project Limitations

SupplierLens is an independent educational portfolio project.

All supplier names, prices, certifications, and verification
statuses are fictional demonstration data. Prices are illustrative
and are not comparable commercial quotes.

The current version is a frontend application using local mock data.
It does not connect to real suppliers, external APIs, or a database.

## Author

**Johnkerby Joseph**

Computer Science | Software Engineering

- [GitHub](https://github.com/Johnkerby1)
- [LinkedIn](https://www.linkedin.com/in/johnkerbyjoseph/)

Developed as a hands-on software engineering learning project
with AI-assisted development, manual verification, and automated
testing.
