import { User } from "../../models/user.model";

export interface IUserRepository {
  save(user: User): Promise<void>;
  findById(id: string): Promise<User | null>;
  findByEmail(email: string): Promise<User | null>;
  delete(id: string): Promise<void>;
  existsByEmail(email: string): Promise<boolean>;
}
