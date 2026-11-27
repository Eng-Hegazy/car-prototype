import type { Car, Supplier } from '../types/rebh';

export function formatNumber(value: number): string {
  return new Intl.NumberFormat('en-US').format(Math.round(value));
}

export function formatCurrency(value: number, guestMode = false): string {
  if (guestMode) {
    return value < 0 ? '**** ج.م-' : '**** ج.م';
  }
  const absFormatted = formatNumber(Math.abs(value));
  return value < 0 ? `${absFormatted}- ج.م` : `${absFormatted} ج.م`;
}

export function getCarTotalCost(car: Car): number {
  return car.purchasePrice + car.customsCost + car.shippingCost + car.prepCost;
}

export function getSupplierTotals(supplier: Supplier) {
  const entriesPurchases = supplier.entries.reduce((sum, e) => sum + e.purchaseAmount, 0);
  const entriesPayments = supplier.entries.reduce((sum, e) => sum + e.paymentAmount, 0);
  const totalPurchases = supplier.openingPurchases + entriesPurchases;
  const totalPaid = supplier.openingPayments + entriesPayments;
  const remaining = totalPurchases - totalPaid;
  return { totalPurchases, totalPaid, remaining };
}
