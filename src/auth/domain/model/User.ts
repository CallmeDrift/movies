export class User {
  constructor(
    public readonly id: string,
    public readonly username: string,
    public readonly role: 'operario' | 'gerente',
    public readonly passwordHash: string
  ) {}
}