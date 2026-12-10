import { User } from "./User";
import { Product } from "./Product";
import { ProductOperations } from "../interfaces/ProductOperations";

export class Admin extends User implements ProductOperations {
  private products: Product[];

  constructor(userId: string, name: string, email: string, products: Product[]) {
    super(userId, name, email);
    this.products = products;
  }

  public displayRole(): void {
    console.log(`Role: Administrator | Name: ${this.name} | Admin Email: ${this.email}`);
  }

  public addProduct(product: Product): void {
    this.products.push(product);
    console.log(`Admin ${this.name} added product: ${product.getSummary()}`);
  }

  public updateProduct(productId: string, updatedName: string, updatedPrice: number): boolean {
    const target = this.products.find((item) => item.getProductId() === productId);
    if (!target) {
      console.log(`Product with ID "${productId}" not found for update.`);
      return false;
    }

    target.setProductName(updatedName);
    target.setPrice(updatedPrice);
    console.log(`Admin ${this.name} updated product: ${target.getSummary()}`);
    return true;
  }

  public deleteProduct(productId: string): boolean {
    const index = this.products.findIndex((item) => item.getProductId() === productId);
    if (index === -1) {
      console.log(`Product with ID "${productId}" not found for deletion.`);
      return false;
    }

    const [removed] = this.products.splice(index, 1);
    console.log(`Admin ${this.name} deleted product: ${removed.getSummary()}`);
    return true;
  }
}