import { User } from "../../../domain/model/User";
import { UserRepositoryPort } from "../../../domain/port/driven/adapter/UserRepositoryPort";

export class InMemoryUserRepository implements UserRepositoryPort {
  private users: User[] = [
    new User('1', 'operario1', 'operario', '1234'),
    new User('2', 'gerente1', 'gerente', 'admin')
  ];

  async findByUsername(username: string): Promise<User | null> {
    return this.users.find(u => u.username === username) || null;
  }
}