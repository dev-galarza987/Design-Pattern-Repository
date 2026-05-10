import { User } from "../models/user.model";
import { IUserRepository } from "../repositories/abstractions/user.repository";

export class UserService {
  //  --> Usar Mapper para mapera DTOs a Entities
  public userRepository: IUserRepository;
  //  --> IMapper here

  constructor(userRepository: IUserRepository) {
    this.userRepository = userRepository;
  }

  async save(user: User) {
    return await this.userRepository.save(user);
  }

  async findById(id: string) {
    return await this.userRepository.findById(id);
  }

  async findByEmail(email: string) {
    return await this.userRepository.findByEmail(email);
  }

  async delete(id: string) {
    return await this.userRepository.delete(id);
  }

  async existsByEmail(email: string) {
    return await this.userRepository.existsByEmail(email);
  }
}
