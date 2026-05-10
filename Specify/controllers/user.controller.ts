import { UserService } from "../service/user.service";

export class UserController {
  protected userService: UserService;

  constructor(userService: UserService) {
    this.userService = userService;
  }

  async findOne(id: string) {
    return await this.userService.findById(id);
  }
}