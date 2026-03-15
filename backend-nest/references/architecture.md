# NestJS Boilerplate Advanced Architecture

## Directory Structure

- `src/commons/`: The heart of the shared logic.
  - `decorators/`: Custom decorators (`@Auth`, `@GetCurrentUser`, `@Message`, `@Pagination`, `@Roles`).
  - `providers/`: Core providers like `guards/`, `interceptor/`, `queue/` (Bull processors).
  - `utils/`: Helpers like `pagination.ts`, `prisma-helper.ts` (search/order helpers), `template-html.ts`.
- `src/modules/`: Feature-based modules.
  - `encryption/`: AES-256-GCM logic used by the storage service.
  - `s3/`: Wrapper for S3-compatible SDK (supports AWS S3, Minio, SeaweedFS) with automatic encryption.
  - `redis/`: Global cache management.
  - `stripe/`: Dynamic module for payment processing.

## Global Configurations (`main.ts`)

- **Versioning**: URI-based, default version '1'.
- **Prefix**: All routes start with `/api`.
- **Security**: Helmet, CORS (with credentials), Cookie-Parser.
- **Interceptors**: `ResponseInterceptor` (standardizes `{ statusCode, message, data }`).
- **Filters**: `HttpExceptionFilter` (standardizes error responses).

## Interaction Patterns

1. **Controller -> Service**: Controllers handle request parsing (DTOs, Pagination, Auth) and return raw data.
2. **Service -> Prisma**: Services use `PrismaService` and shared `prisma-helpers` for queries.
3. **Service -> Queue**: Long-running tasks are offloaded to Bull (`@InjectQueue`).
4. **Service -> Storage**: File operations always pass through the central S3 service for encryption/decryption.
