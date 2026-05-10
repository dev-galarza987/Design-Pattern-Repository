import { User } from "../../models/user.model";
import { IUserRepository } from "../abstractions/user.repository";

export class UserPostgreSQLRepository implements IUserRepository {
  async findByEmail(email: string): Promise<User | null> {
    return new User("1", "Victor H.", "dev.galarza@gmail.com");
  }
  async existsByEmail(email: string): Promise<boolean> {
    return true;
  }
  async save(entity: User): Promise<void> {
    //
  }
  async findById(id: string): Promise<User | null> {
    return null;
  }
  async findAll(): Promise<User[] | []> {
    return []
  }
  async delete(id: string): Promise<void> {
    //
  }
  async exists(id: string): Promise<boolean> {
    return true;
  }
  
}