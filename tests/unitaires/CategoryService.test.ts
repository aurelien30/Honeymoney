import { describe, expect, it, vi } from "vitest";
import { CategoryService } from "../../backend/src/services/CategoryService";

// Fabrique un faux modèle, réglable pour chaque test.
function store(used: boolean, deleted: boolean) {
  return {
    findAll: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    isUsed: vi.fn().mockResolvedValue(used),
    delete: vi.fn().mockResolvedValue(deleted),
  };
}

describe("CategoryService", () => {
  it("refuse de supprimer une catégorie utilisée", async () => {
    const fake = store(true, true);
    await expect(new CategoryService(fake).delete("u", "c")).rejects.toMatchObject({ status: 409 });
    expect(fake.delete).not.toHaveBeenCalled();
  });

  it("répond 404 pour une catégorie qui n'est pas à soi", async () => {
    const service = new CategoryService(store(false, false));
    await expect(service.delete("u", "c")).rejects.toMatchObject({ status: 404 });
  });
});
