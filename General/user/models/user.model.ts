import { Entity } from "../../shared/model/entity";

export class User extends Entity {
  //  --> Prop
  email: string;
  name: string;
  createdAt: Date;

  //  --> Builder
  constructor(id: string, name: string, email: string) {
    super(id);  //  --> Builder: Entity()
    this.name = name;
    this.email = email;
    this.createdAt = new Date();
  }

  //  --> Method
}
