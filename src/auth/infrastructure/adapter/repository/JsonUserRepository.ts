import { User } from "../../../domain/model/User";
import { UserRepositoryPort } from "../../../domain/port/driven/adapter/UserRepositoryPort";
import fs from 'fs';
import path from 'path';

export class JsonUserRepository implements UserRepositoryPort {
  private users: User[];

    constructor() {
    const filePath = path.resolve(__dirname, '../../../../../database/users.json');
    const data = fs.readFileSync(filePath, 'utf-8');
    const json = JSON.parse(data);
    this.users = json.map(
      (u: any, index: number) => new User(u.id ?? String(index + 1), u.nombreUsuario, u.username, u.role, u.password)
    );
  }

    async findByUsername(username: string): Promise<User | null> {
    return this.users.find((user) => user.username === username) || null;
  }

  async findById(id: string): Promise<User | null> {
    return this.users.find((user) => user.id === id) || null;
  }
}
