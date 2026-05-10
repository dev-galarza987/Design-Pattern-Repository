import { User } from "../../models/user.model";
import { IUserRepository } from "../abstractions/user.repository";

export class UserInMemoryRepository implements IUserRepository {
  private users: Map<string, User> = new Map();

  async save(user: User): Promise<void> {
    this.users.set(user.id, user);
  }

  async findById(id: string): Promise<User | null> {
    return this.users.get(id) || null;
  }

  async findByEmail(email: string): Promise<User | null> {
    for (const user of this.users.values()) {
      if (user.email === email) return user;
    }
    return null;
  }

  async delete(id: string): Promise<void> {
    this.users.delete(id);
  }

  async existsByEmail(email: string): Promise<boolean> {
    return Array.from(this.users.values()).some((u) => u.email === email);
  }
}
