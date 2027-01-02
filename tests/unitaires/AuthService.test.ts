import { describe, expect, it, vi } from "vitest";
import { AuthService, type UserStore } from "../../backend/src/services/AuthService";

const input = { username: "Test", email: "test@example.com", password: "phrase-de-test-longue" };

describe("AuthService", () => {
  it("indique si un compte existe", async () => {
    const create = vi.fn<UserStore["create"]>();

    await expect(new AuthService({ count: async () => 0, create }).hasAccount()).resolves.toBe(
      false,
    );
    await expect(new AuthService({ count: async () => 1, create }).hasAccount()).resolves.toBe(
      true,
    );
  });

  it("enregistre un hachage, jamais le mot de passe", async () => {
    const create = vi
      .fn<UserStore["create"]>()
      .mockResolvedValue({ id: "1", username: "Test", email: input.email });
    await new AuthService({ count: async () => 0, create }).register(input);

    const saved = create.mock.calls[0]?.[0];
    expect(saved).toBeDefined();
    if (saved) {
      expect(saved.passwordHash).toMatch(/^\$argon2id\$/);
      expect(saved).not.toHaveProperty("password");
    }
  });

  it("refuse un second compte", async () => {
    const create = vi.fn<UserStore["create"]>();
    const service = new AuthService({ count: async () => 1, create });

    await expect(service.register(input)).rejects.toMatchObject({ status: 409 });
    expect(create).not.toHaveBeenCalled();
  });
});
