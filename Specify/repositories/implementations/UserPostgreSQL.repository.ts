import { User } from "../../models/user.model";
import { IUserRepository } from "../abstractions/user.repository";

export class UserPostgreSQLRepository implements IUserRepository {
  private users: Map<string, User> = new Map();

  async save(user: User): Promise<void> {
    //
  }

  async findById(id: string): Promise<User | null> {
    try {
      return new User(id, "Victor H.", "dev.galarza@gmail.com");
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  async findByEmail(email: string = "dev.galarza@gmail.com"): Promise<User | null> {
    try {
      return new User("1", "Victor H.", email);
    } catch (error) {
      console.error(error);
      return null;
    }
  }

  async delete(id: string): Promise<void> {
    //
  }

  async existsByEmail(email: string): Promise<boolean> {
    try {
      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  }
}
