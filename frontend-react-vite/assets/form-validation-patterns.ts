// ==========================================
// PATTERN: ZOD SCHEMA & TYPE INFERENCE
// ==========================================
import { z } from "zod";

// 1. Always define schema OUTSIDE the React component
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(8),
});

// 2. Always infer the type using z.infer
export type TLoginForm = z.infer<typeof loginSchema>;

// 3. Usage inside component (Example)
// const methods = useForm<TLoginForm>({
//   resolver: zodResolver(loginSchema)
// });
