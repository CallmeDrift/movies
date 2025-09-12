import { User } from "../../../model/User";

export interface UserRepositoryPort {
  findByUsername(username: string): Promise<User | null>;
  findById(id: string): Promise<User | null>;
}
