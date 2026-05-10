import { IGenericRepository } from "../../../shared/repository/repository";
import { Product } from "../../models/product.model";

export interface IProductRepository extends IGenericRepository<Product> {
  // Métodos adicionales del dominio
  findByEmail(email: string): Promise<Product | null>;
  existsByEmail(email: string): Promise<boolean>;
}