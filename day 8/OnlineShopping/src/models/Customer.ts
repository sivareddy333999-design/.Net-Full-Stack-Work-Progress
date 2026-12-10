import { User } from "./User";
import { Product } from "./Product";
import { ShoppingUtils } from "../utils/ShoppingUtils";

export interface OrderRecord {
  orderId: string;
  customerId: string;
  customerName: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  totalAmount: number;
  couponCode?: string;
}

export class Customer extends User {
  private catalog: Product[];

  constructor(userId: string, name: string, email: string, catalog: Product[]) {
    super(userId, name, email);
    this.catalog = catalog;
  }

  public displayRole(): void {
    console.log(`Role: Customer | Name: ${this.name} | Contact: ${this.email}`);
  }

  public viewProducts(): void {
    console.log(`\n--- Catalog viewed by ${this.name} ---`);
    if (this.catalog.length === 0) {
      console.log("No products available.");
      return;
    }
    this.catalog.forEach((product, idx) => {
      console.log(`${idx + 1}. ${product.getSummary()}`);
    });
  }

  // Method overload signatures
  public placeOrder(productName: string): OrderRecord;
  public placeOrder(productName: string, quantity: number): OrderRecord;
  public placeOrder(productName: string, quantity: number, couponCode: string): OrderRecord;

  // Single implementation handling all overloads
  public placeOrder(productName: string, quantity = 1, couponCode?: string): OrderRecord {
    if (quantity <= 0) {
      throw new Error("Order quantity must be at least 1.");
    }

    const product = this.catalog.find(
      (item) => item.getProductName().toLowerCase() === productName.toLowerCase()
    );

    if (!product) {
      throw new Error(`Product "${productName}" is not available in the catalog.`);
    }

    const unitPrice = product.getPrice();
    const subtotal = unitPrice * quantity;
    const discount = ShoppingUtils.calculateDiscount(subtotal, couponCode);
    const totalAmount = ShoppingUtils.calculateTotal(unitPrice, quantity, couponCode);
    const orderId = ShoppingUtils.generateOrderId();

    const order: OrderRecord = {
      orderId,
      customerId: this.userId,
      customerName: this.name,
      productName: product.getProductName(),
      quantity,
      unitPrice,
      discount,
      totalAmount,
      couponCode,
    };

    console.log(
      `\nOrder Placed [${order.orderId}] by ${this.name} (${this.email}): ` +
        `${order.quantity} x ${order.productName} @ $${order.unitPrice.toFixed(2)}` +
        (order.couponCode ? ` | Coupon: ${order.couponCode} (-$${order.discount.toFixed(2)})` : "") +
        ` | Total: $${order.totalAmount.toFixed(2)}`
    );

    return order;
  }
}