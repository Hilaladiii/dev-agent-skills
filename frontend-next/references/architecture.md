# Next.js Architecture & State Management Guidelines

## 1. Directory Structure (App Router)

Adhere strictly to this modular folder structure:

- `api/`: Backend integrations grouped by feature (e.g., `api/auth/`).
  - `index.ts`: Actual API calls (e.g., Axios).
  - `type.ts`: Request/Response types. Every response MUST wrap in `TApiResponse<T>`.
- `app/`: Contains all Next.js routes using the App Router.
  - Use Next.js conventions: `page.tsx` for UI, `layout.tsx` for layouts, `loading.tsx` for loading states.
  - Group pages logically using Route Groups (e.g., `(public)` or `(private)`).
  - **Colocation Rule:** Inside a route folder, use `_components/`, `_hooks/`, and `_utils/` for route-exclusive logic. These folders are ignored by the router.
  - **Promotion Rule:** If used in >1 route, move to global `commons/` or `components/`.
- `commons/`: Globally shared resources (`commons/hooks/`, `commons/constant/`, `commons/types/`).
- `components/`: Dumb, highly reusable generic UI components (Buttons, Inputs). No business logic here.
- `libs/`: Third-party configs (Axios, TanStack).
- `utils/`: Global helpers.

## 2. State Management Constraints

- **Server State:** Use ONLY TanStack React Query for async data fetching and caching on the client side.
- **Client State:** Use standard React hooks (`useState`, `useReducer`) for synchronous local state.
