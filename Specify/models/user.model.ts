export class User {
  //  --> Prop
  id: string;
  name: string;
  email: string;
  createdAt: Date;

  //  --> Builder
  constructor(id: string, name: string, email: string) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.createdAt = new Date();
  }

  //  --> Method
}
