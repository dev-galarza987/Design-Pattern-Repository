import { UserController } from "./controllers/user.controller";
import { UserInMemoryRepository } from "./repositories/implementations/UserInMernory.repository";
import { UserPostgreSQLRepository } from "./repositories/implementations/UserPostgreSQL.repository";
import { UserService } from "./service/user.service";

(() => {
  //  --> Se puede cambiar cualquier Database y Mockear
  //const userRepository = new UserInMemoryRepository();
  const userRepository = new UserPostgreSQLRepository();

  const userService = new UserService(userRepository);
  const userController = new UserController(userService);

  console.log("Repository: ", userRepository);
  console.log("Service: ", userService);
  console.log("Controller: ", userController);
})();
