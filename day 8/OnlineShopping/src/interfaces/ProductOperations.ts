import { Product } from "../models/Product";

export interface ProductOperations {
  addProduct(product: Product): void;
  updateProduct(productId: string, updatedName: string, updatedPrice: number): boolean;
  deleteProduct(productId: string): boolean;
}