import { z } from "zod";
const UserSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  age: z.number().int().positive().optional()
});
type User = z.infer<typeof UserSchema>;
const parsed = UserSchema.safeParse({ name: "Alice", email: "a@b.com" });
console.log(parsed.success);
