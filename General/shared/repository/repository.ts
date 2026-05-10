import { Entity } from "../model/entity";

export interface IGenericRepository<TEntity extends Entity> {
  save(entity: TEntity): Promise<void>;
  findById(id: string): Promise<TEntity | null>;
  findAll(): Promise<TEntity[] | []>;
  delete(id: string): Promise<void>;
  exists(id: string): Promise<boolean>;
}