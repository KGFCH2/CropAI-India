# Project File Instructions — CropAI_India

This file lists main files in the repository and a short description of each file's purpose and responsibilities.

---

## Top-level project files

- `README.md`: Project overview, problem statement, architecture diagrams, roadmap and high-level usage notes.
- `DEVELOPING.md`: Developer quick-start instructions (install, build, PWA/CI notes, next steps).
- `INSTRUCTIONS.md`: This file — concise descriptions of repository files.
- `package.json`: NPM scripts, dependencies and devDependencies. Scripts include `dev`, `build`, `test`, `format`, `typecheck`, `generate-sw`, and `deploy`.
- `package-lock.json`: Exact resolved dependency tree used by npm.
- `vite.config.ts`: Vite configuration (React plugin, base path handling for dev/production, optimizeDeps exclusions).
- `tsconfig.json`: Aggregate TypeScript project references.
- `tsconfig.app.json`: TypeScript compiler options for the app (strict settings enabled, JSX setting, include `src`).
- `tsconfig.node.json`: Node-specific TypeScript options (if present for tooling).
- `postcss.config.js`: PostCSS configuration used with Tailwind.
- `tailwind.config.js`: Tailwind CSS configuration.
- `index.html`: App HTML entry. Contains initial crop-themed loading placeholder (`#initial-loader`) and links to `manifest.webmanifest`.
- `.eslintrc.cjs`: ESLint configuration for the project (basic React/JS rules).
- `.prettierrc`: Prettier formatting rules.
- `.prettierignore`: Files/dirs ignored by Prettier.
- `.eslintignore`: Files/dirs ignored by ESLint.
- `.gitignore`: Files and folders excluded from git (node_modules, dist, editor dirs, env files).
- `.github/workflows/ci.yml`: GitHub Actions workflow for CI (install, lint, typecheck, test, build) with npm cache.
- `scripts/generate-sw.js`: Node script (ESM) using Workbox (`workbox-build`) that generates a production `dist/sw.js` precache after build.
- `sw.js`: Development service worker at project root (used during dev or as a fallback). Contains simple precache and stale-while-revalidate logic.
- `manifest.webmanifest`: Web App Manifest for PWA metadata (icons point to `favicon.svg`).
- `favicon.svg`: Project favicon used for both browser tab and manifest icons.
- `vercel.json`: Vercel deployment configuration (if present).
- `workflow-diagram.md`: Project workflow/diagram in Mermaid or documentation form.

---

## Scripts and CI artifacts

- `scripts/generate-sw.js`: Generates a Workbox-based `sw.js` into the `dist/` folder after `vite build` finishes. Uses `globPatterns` to precache `assets/**/*` and `index.html` and sets runtime caching strategies.

---

## Source (`src/`)

### Application entry & global

- `src/main.tsx`: React application entry. Renders `<App />`, registers service worker (`/sw.js`), and removes the initial static loader (`#initial-loader`) after mount. Also contains short fade-out removal logic.
- `src/index.css`: Global CSS including Tailwind imports, custom CSS variables, component styles, and the crop-themed loader animation and reduced-motion handling.
- `src/vite-env.d.ts`: Vite environment TypeScript definitions.
- `src/setupTests.ts`: Test setup file that imports `@testing-library/jest-dom` matchers for Vitest.
- `src/sentry.ts`: Optional Sentry initialization placeholder (no-op unless configured via environment variable).

### Core UI

- `src/App.tsx`: Root React component that composes routing, theme provider, auth provider and renders top-level layout. (Primary app shell and route mounting point.)
- `src/components/Layout.tsx`: App layout component — header, footer, and main content wrappers.
- `src/components/Avatar.tsx`: Small avatar component used in user interfaces.
- `src/components/ThemeToggle.tsx`: Toggle for light/dark themes using `ThemeContext`.
- `src/components/ProtectedRoute.tsx`: Route wrapper that protects private routes based on auth context.

### Components — Auth

- `src/components/auth/LoginForm.tsx`: Login form component and validation logic.
- `src/components/auth/SignupForm.tsx`: Signup form UI and client-side validations.
- `src/components/auth/ForgotPasswordForm.tsx`: Password reset form component.

### Other UI components

- `src/components/CropCard.tsx`: Card component displaying a crop's summary and detailed metrics (yield, price, revenue, profit margin, market demand, weather risk). Includes front/back flip UI.
- `src/components/ChatSupport.tsx`: Chat/assistant UI used to provide contextual help and quick diagnostics; intended to be augmented by NLP or a chat backend.

### Contexts

- `src/contexts/AuthContext.tsx`: Authentication context — user state, login/logout helpers and persisted session handling.
- `src/contexts/ThemeContext.tsx`: Theme context — manages light/dark mode and exposes toggles and persistence.

### Data

- `src/data/cropData.ts`: Static seed data for crops used by the app for demonstration and UI rendering.

### Pages

- `src/pages/HomePage.tsx`: Landing/home page, marketing copy, and links to app features.
- `src/pages/Dashboard.tsx`: Main dashboard that lists crops, shows charts (Recharts), and links to detailed views.

---

## Tests

- `vitest.config.ts`: Vitest configuration (jsdom environment, globals enabled, setup file configured).
- `src/components/__tests__/CropCard.test.tsx`: Example unit tests for the `CropCard` component using Testing Library and Vitest.

---

## Build & PWA behavior

- `index.html` has an initial crop-themed loader (`#initial-loader`) which is visible while JS bundles load; `src/main.tsx` removes it once React mounts for a smooth start-up.
- `manifest.webmanifest` contains PWA metadata and points icons to `favicon.svg`.
- `sw.js` (root) contains a development/service-worker strategy with pre-cache and stale-while-revalidate; a more robust Workbox-generated `dist/sw.js` is produced by `scripts/generate-sw.js` during `npm run build`.
- `scripts/generate-sw.js` (Workbox script) creates a hashed-asset friendly precache and runtime caching strategies for production builds.

---

## Tooling & recommended workflow notes

- Use `npm run dev` to start the Vite dev server.
- Use `npm run build` to build production assets; the build automatically runs `postbuild` which generates a Workbox `dist/sw.js`.
- Use `npm test` to run Vitest tests.
- Use `npm run lint` and `npm run format` to keep code quality and formatting consistent.
- The repository includes `.eslintrc.cjs`, `.prettierrc`, `.prettierignore` and `.eslintignore` to help enforce style and avoid noisy linting in `dist` and `node_modules`.

---

## Where to extend for major features

- ML/Inference: add a `src/services/model.ts` or `src/api/` server integration. Add `data/labeling/` or `scripts/` for dataset management.
- Offline-first improvements: enhance `scripts/generate-sw.js` runtime caching rules or use `workbox-window` in `src/main.tsx` to control updates and prompt users.
- Tests & CI: expand `src/__tests__/` coverage and add end-to-end tests with Playwright; update `.github/workflows/ci.yml` accordingly.

---

If you'd like, I can generate a more verbose per-file README (include function signatures and notable exports) or auto-generate a visual dependency map. Which would you prefer next?