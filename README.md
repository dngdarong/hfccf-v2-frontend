# HFCCF V2 Frontend

Vue 3 frontend for the Hope for Cambodian Children Foundation (HFCCF) V2
selective rebuild.

## Stack

- Vue 3.5.30 with Composition API and Vite 7.3.2
- PrimeVue 4.5.4 and PrimeIcons
- Tailwind CSS 4.2.1
- Pinia 3.0.4
- Vue Router 5.0.3
- Vue I18n 11.3.0
- Axios 1.13.6
- Vitest 4.1.6

## Current foundation

- Sanctum SPA cookie/session integration with credentialed Axios requests.
- CSRF initialization through `/sanctum/csrf-cookie`.
- Authentication state, route guards and scoped permission-aware navigation.
- User Management, profile and password-change interfaces.
- English and Khmer localization with `kh` mapped to HTML language `km`.
- Inter and Kantumruy Pro local fonts.
- Latin digits for formatted numbers and dates in both languages.
- HFCCF light design system, department themes and global feedback components.

Sport Player Management and other business-module pages are planned for later
stages.

## Local setup

1. Copy `.env.example` to a private local environment file.
2. Set the V2 API origin and base URL:

```dotenv
VITE_API_ORIGIN=http://127.0.0.1:8001
VITE_API_BASE_URL=http://127.0.0.1:8001/api/v1
```

3. Install the locked dependencies:

```powershell
npm ci
```

4. Start the development server on loopback:

```powershell
npm run dev -- --host 127.0.0.1 --port 5173
```

The backend must be running separately at `http://127.0.0.1:8001`. Use the same
hostname consistently for browser cookie and CSRF behavior.

## Verification

Run frontend tests:

```powershell
npm.cmd run test:run -- --reporter=dot
```

Create a production build:

```powershell
npm.cmd run build
```

## Frontend structure

- `src/app/` — router and application plugins.
- `src/assets/styles/` — HFCCF tokens, typography and department themes.
- `src/core/` — authentication, dashboard and user features.
- `src/shared/` — reusable components, services, composables and utilities.
- `src/locales/` — English and Khmer messages.
- `src/tests/` — frontend foundation and integration tests.

## Security and localization rules

- Do not store authentication tokens in localStorage or sessionStorage.
- Do not commit private `.env` files, credentials or generated build output.
- Frontend permission checks are for UX only; backend authorization remains the
  security boundary.
- Interface language changes do not translate or mutate stored business data.
- Automatically formatted numeric values always use Latin digits `0-9`.
- Preserve the original HFCCF logo and approved font licenses.

## Repository

Local repository branch: `main`.

Remote: `https://github.com/dngdarong/hfccf-v2-frontend.git`
