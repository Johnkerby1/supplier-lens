import { describe, it, expect } from "vitest";
import { suppliers } from "../data/suppliers";
import { MAX_COMPARISON, toggleSupplier } from "./comparison";

const first = suppliers[0]!.id;
const second = suppliers[1]!.id;
const third = suppliers[2]!.id;
const fourth = suppliers[3]!.id;

describe("Supplier comparison selection", () => {
  it("adds a supplier to an empty selection", () => {
    const result = toggleSupplier([], first);

    expect(result).toEqual([first]);
  });

  it("adds a second supplier and preserves selection order", () => {
    const result = toggleSupplier([first], second);

    expect(result).toEqual([first, second]);
  });

  it("removes an already selected supplier instead of duplicating it", () => {
    const result = toggleSupplier([first, second], first);

    expect(result).toEqual([second]);
  });

  it("allows a maximum of three selected suppliers", () => {
    const result = toggleSupplier([first, second], third);

    expect(MAX_COMPARISON).toBe(3);
    expect(result).toHaveLength(MAX_COMPARISON);
    expect(result).toEqual([first, second, third]);
  });

  it("prevents selecting a fourth supplier", () => {
    const selected = [first, second, third];
    const result = toggleSupplier(selected, fourth);

    expect(result).toEqual([first, second, third]);
    expect(result).not.toContain(fourth);
  });

  it("allows a new selection after removing a supplier", () => {
    const selected = [first, second, third];

    const afterRemoval = toggleSupplier(selected, second);
    const result = toggleSupplier(afterRemoval, fourth);

    expect(result).toEqual([first, third, fourth]);
  });

  it("does not mutate the original array when adding a supplier", () => {
    const selected = [first];
    const result = toggleSupplier(selected, second);

    expect(selected).toEqual([first]);
    expect(result).toEqual([first, second]);
    expect(result).not.toBe(selected);
  });

  it("does not mutate the original array when removing a supplier", () => {
    const selected = [first, second];
    const result = toggleSupplier(selected, first);

    expect(selected).toEqual([first, second]);
    expect(result).toEqual([second]);
    expect(result).not.toBe(selected);
  });
});
