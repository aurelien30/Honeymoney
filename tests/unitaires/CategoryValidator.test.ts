import { describe, expect, it } from "vitest";
import {
  createCategorySchema,
  idSchema,
  updateCategorySchema,
} from "../../backend/src/validators/CategoryValidator";

describe("CategoryValidator", () => {
  it("normalizes names and rejects invalid or unknown fields", () => {
    const result = createCategorySchema.safeParse({
      name: "  Food  ",
      color: "#aBc123",
      icon: "food",
      type: "EXPENSE",
    });

    expect(result.success).toBe(true);
    if (result.success) expect(result.data.name).toBe("Food");

    expect(
      createCategorySchema.safeParse({
        name: "Food",
        color: "red",
        icon: "food",
        type: "EXPENSE",
      }).success,
    ).toBe(false);
    expect(
      createCategorySchema.safeParse({
        name: "Food",
        color: "#aBc123",
        icon: "food",
        type: "EXPENSE",
        extra: true,
      }).success,
    ).toBe(false);
  });

  it("allows partial updates but requires a change and validates IDs", () => {
    expect(updateCategorySchema.safeParse({ name: "  Groceries " })).toMatchObject({
      success: true,
      data: { name: "Groceries" },
    });
    expect(updateCategorySchema.safeParse({}).success).toBe(false);
    expect(updateCategorySchema.safeParse({ type: "INCOME" }).success).toBe(false);
    expect(idSchema.safeParse("not-a-uuid").success).toBe(false);
  });
});
