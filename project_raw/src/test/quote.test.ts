import { describe, expect, it } from "vitest";

import { GATE_LINES, GRAND_TOTAL, SOFTWARE_LINES, lineTotal, sumLines } from "@/lib/quote";

describe("offer prices", () => {
  it("prices each gate at 45,000", () => {
    expect(GATE_LINES[0]?.unitPrice).toBe(45000);
  });

  it("prices the software at 15,000 plus 6,000 for database setup", () => {
    expect(SOFTWARE_LINES.map((line) => line.unitPrice)).toEqual([15000, 6000]);
    expect(sumLines(SOFTWARE_LINES)).toBe(21000);
  });

  it("multiplies unit price by quantity and adds both groups into the grand total", () => {
    expect(lineTotal({ name: "x", unitPrice: 45000, qty: 2 })).toBe(90000);
    expect(GRAND_TOTAL).toBe(sumLines(GATE_LINES) + 21000);
  });
});
