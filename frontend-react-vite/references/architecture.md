# Architecture & State Management Guidelines

## 1. Directory Structure

Adhere strictly to this modular folder structure:

- `api/`: Backend integrations grouped by feature (e.g., `api/auth/`).
  - `index.ts`: Actual API calls (e.g., Axios).
  - `type.ts`: Request/Response types. Every response MUST wrap in `TApiResponse<T>`.
- `pages/`: Website pages using Next.js-style file-based routing. Grouped by access (`(public)` or `(private)`).
  - **Colocation Rule:** Inside a page folder, use `_components/`, `_hooks/`, `_schema/`, and `_utils/` for page-exclusive logic.
  - **Promotion Rule:** If used in >1 page, move to global `commons/` or `utils/`.
- `commons/`: Globally shared resources (`commons/hooks/`, `commons/constant/`, `commons/types/`).
- `components/`: Dumb, highly reusable generic UI components (Buttons, Inputs). No business logic here.
- `libs/`: Third-party configs (Axios, TanStack).
- `utils/`: Global helpers.

## 2. State Management Constraints

- **Server State:** Use ONLY TanStack React Query for async data, caching, and server state.
- **Client State:** Use standard React hooks (`useState`, `useReducer`) for synchronous local state (e.g., UI toggles). NEVER abuse React Query for local-only state.
