/** Price list of the OLTANI offer. All amounts are in Egyptian pounds. */
export type QuoteLine = { name: string; unitPrice: number; qty: number };

export const GATE_LINES: QuoteLine[] = [
  { name: "بوابة Parking Barrier بذراع 4 متر (تشمل 2 ريموت)", unitPrice: 45000, qty: 2 },
  { name: "مواسير PVC البيت الهندسي 25 مم", unitPrice: 150, qty: 8 },
  { name: "كابل شبكة Cat 6", unitPrice: 35, qty: 50 },
  { name: "كابل ترمو بلاستيك السويدي 3×1", unitPrice: 75, qty: 50 },
  { name: "النقل والتركيب والبرمجة والاختبار", unitPrice: 18000, qty: 1 },
];

export const SOFTWARE_LINES: QuoteLine[] = [
  { name: "برنامج QR Code Entrance (ترخيص دائم)", unitPrice: 15000, qty: 1 },
  { name: "ربط وتهيئة قاعدة البيانات", unitPrice: 6000, qty: 1 },
];

export function lineTotal(line: QuoteLine): number {
  return line.unitPrice * line.qty;
}

export function sumLines(lines: QuoteLine[]): number {
  return lines.reduce((sum, line) => sum + lineTotal(line), 0);
}

export const GRAND_TOTAL = sumLines(GATE_LINES) + sumLines(SOFTWARE_LINES);

export function formatEgp(amount: number): string {
  return amount.toLocaleString("en-US");
}
