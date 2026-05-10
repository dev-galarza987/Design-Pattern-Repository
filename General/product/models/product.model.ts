import { Entity } from "../../shared/model/entity";

export class Product extends Entity {
  //  --> Prop
  name: string;
  price: number;
  stock: number;
  category: string;

  //  --> Builder
  constructor(
    id: string,
    name: string,
    price: number,
    stock: number,
    category: string,
  ) {
    super(id); //  --> Builder: Entity()
    this.name = name;
    this.price = price;
    this.stock = stock;
    this.category = category;
  }

  //  --> Method
}
