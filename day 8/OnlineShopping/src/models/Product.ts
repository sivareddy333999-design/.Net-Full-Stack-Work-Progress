export class Product {
  private productId: string;
  private productName: string;
  private price: number;

  constructor(productId: string, productName: string, price: number) {
    this.productId = productId;
    this.productName = productName;
    this.price = 0;
    this.setPrice(price);
  }

  public getProductId(): string {
    return this.productId;
  }

  public setProductId(productId: string): void {
    if (!productId.trim()) {
      throw new Error("Product ID cannot be empty.");
    }
    this.productId = productId;
  }

  public getProductName(): string {
    return this.productName;
  }

  public setProductName(productName: string): void {
    if (!productName.trim()) {
      throw new Error("Product name cannot be empty.");
    }
    this.productName = productName;
  }

  public getPrice(): number {
    return this.price;
  }

  public setPrice(price: number): void {
    if (price < 0) {
      throw new Error("Product price cannot be negative.");
    }
    this.price = price;
  }

  public getSummary(): string {
    return `[${this.productId}] ${this.productName} - $${this.price.toFixed(2)}`;
  }
}