export namespace ShoppingUtils {
  export function calculateDiscount(amount: number, couponCode?: string): number {
    if (!couponCode) {
      return 0;
    }

    const normalizedCode = couponCode.trim().toUpperCase();
    switch (normalizedCode) {
      case "SAVE10":
        return Number((amount * 0.1).toFixed(2));
      case "SAVE20":
        return Number((amount * 0.2).toFixed(2));
      case "WELCOME50":
        return Math.min(amount, 50);
      default:
        return 0;
    }
  }

  export function calculateTotal(unitPrice: number, quantity: number, couponCode?: string): number {
    const subtotal = unitPrice * quantity;
    const discount = calculateDiscount(subtotal, couponCode);
    const total = subtotal - discount;
    return Number(Math.max(0, total).toFixed(2));
  }

  export function generateOrderId(): string {
    const timestamp = Date.now().toString(36).toUpperCase();
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    return `ORD-${timestamp}-${randomPart}`;
  }
}