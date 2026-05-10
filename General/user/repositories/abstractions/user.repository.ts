import { Product } from "../../../product/models/user.model";
import { IGenericRepository } from "../../../shared/repository/repository";
import { User } from "../../models/user.model";

export interface IUserRepository extends IGenericRepository<User> {
  // ... Metodos adicionales
  findByEmail(email: string): Promise<User | null>;
  existsByEmail(email: string): Promise<boolean>;
}