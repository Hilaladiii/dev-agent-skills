# Coding Standards & Naming Conventions

## 1. TypeScript Rules
* **Strict Typing:** Write Best Practice TypeScript. The `any` type is STRICTLY PROHIBITED.
* **Type Naming:** * Interfaces MUST start with `I` (e.g., `ILoginRequest`).
    * Types MUST start with `T` (e.g., `TUser`, `TLoginResponse`).

## 2. File & Component Naming
* **File Naming:** Strictly use `kebab-case` for all files (e.g., `user-profile.tsx`, `use-auth.ts`).
* **Component Naming:** Strictly use `PascalCase` for React Component functions and exports (e.g., `UserProfile`).

## 3. Imports
* Always use absolute imports via path aliases (e.g., `@/components/...`, `@/api/...`). 
* DO NOT use deeply nested relative imports (e.g., `../../../../utils`).
