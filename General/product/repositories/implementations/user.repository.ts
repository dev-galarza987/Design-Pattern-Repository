import { Product } from "../../models/product.model";
import { IProductRepository } from "../abstractions/product.repository";

export class UserPostgreSQLRepository implements IProductRepository {
  async findByEmail(email: string): Promise<Product | null> {
    return null;
  }
  async existsByEmail(email: string): Promise<boolean> {
    return false;
  }
  async findAllByCategory(category: string): Promise<Product[] | []> {
    return [];
  }
  async updateStock(id: string, newStock: number): Promise<void> {
    //
  }
  async save(entity: Product): Promise<void> {
    //
  }
  async findById(id: string): Promise<Product | null> {
    return new Product("1", "product 1", 20, 3, "any");
  }
  async findAll(): Promise<Product[]> {
    const product = [
      new Product("1", "product 1", 20, 3, "any"),
      new Product("2", "product 2", 20, 3, "any"),
      new Product("3", "product 3", 20, 3, "any"),
      new Product("4", "product 4", 20, 3, "any"),
    ]
    return product;
  }
  async delete(id: string): Promise<void> {
    //
  }
  async exists(id: string): Promise<boolean> {
    return true;
  }
  //
}