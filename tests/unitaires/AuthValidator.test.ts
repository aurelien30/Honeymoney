import { describe, expect, it } from "vitest";
import { registerSchema } from "../../backend/src/validators/AuthValidator";

describe("registerSchema", () => {
  it("normalizes username and email", () => {
    const result = registerSchema.safeParse({
      username: " Alice ",
      email: " Alice@EXAMPLE.COM ",
      password: "a sufficiently long password",
    });

    expect(result.success).toBe(true);
    if (result.success) {
      expect(result.data).toEqual({
        username: "Alice",
        email: "alice@example.com",
        password: "a sufficiently long password",
      });
    }
  });

  it("rejects unknown fields and invalid credentials", () => {
    const input = {
      username: "Alice",
      email: "alice@example.com",
      password: "a sufficiently long password",
    };

    expect(registerSchema.safeParse({ ...input, role: "admin" }).success).toBe(false);
    expect(registerSchema.safeParse({ ...input, email: "invalid" }).success).toBe(false);
    expect(registerSchema.safeParse({ ...input, password: "short" }).success).toBe(false);
  });
});
