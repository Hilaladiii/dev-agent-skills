# Coding Standards & Next.js Paradigms

## 1. Server Components vs Client Components

- **Default is Server:** By default, all Next.js App Router components are Server Components.
- **The `"use client"` Directive:** You MUST add `"use client";` at the very top of the file if the component or hook uses:
  - React hooks (`useState`, `useEffect`, `useContext`)
  - React Query hooks (`useQuery`, `useMutation`)
  - Form hooks (`useForm` from `react-hook-form`)
  - DOM APIs or event listeners (`onClick`, `onChange`)

## 2. TypeScript Rules

- **Strict Typing:** Write Best Practice TypeScript. The `any` type is STRICTLY PROHIBITED.
- **Type Naming:** \* Interfaces MUST start with `I` (e.g., `ILoginRequest`).
  - Types MUST start with `T` (e.g., `TUser`, `TLoginResponse`).

## 3. File & Component Naming

- **Next.js Route Files:** Must be named exactly `page.tsx`, `layout.tsx`, etc.
- **Other File Naming:** Strictly use `kebab-case` (e.g., `user-profile.tsx`, `use-auth.ts`).
- **Component Naming:** Strictly use `PascalCase` for React Component functions and exports.

## 4. Imports

- Always use absolute imports via path aliases (e.g., `@/components/...`, `@/api/...`).
- DO NOT use deeply nested relative imports.
