# NestJS Coding Standards & Patterns

## 1. Authentication & RBAC

Use the `@Auth` decorator for all protected routes.

- For public: No decorator.
- For authenticated: `@Auth()`.
- For specific roles: `@Auth([Role.USER])`.
- Get user data: `@GetCurrentUser('sub') userId: string`.

## 2. Standardized Pagination

Always use the `@Pagination()` decorator in controllers and `responsePaginate` utility in services for list endpoints.

## 3. Response Formatting

- **Message**: Always use the `@Message('...')` decorator on controller methods.
- **Data**: Return the raw object/array from the service. The `ResponseInterceptor` will wrap it.
- **Errors**: Throw `HttpException` or its subclasses (e.g., `BadRequestException`, `NotFoundException`).

## 4. File Handling (Storage & Encryption)

- **Upload**: Use `S3Service.upload(file)` (returns `{ url, filename }`). Files are encrypted automatically.
- **Download/Buffer**: Use `S3Service.getFileBuffer(key)` to get the decrypted Buffer.

## 5. Background Jobs (Bull)

Inject the queue in the constructor (`@InjectQueue('queueName')`). Define new processors in `src/commons/providers/queue/`.

## 6. Prisma Helpers

Use helpers for clean queries, such as `searchContains` for case-insensitive searches:
`const where = { subject: searchContains(query) };`
