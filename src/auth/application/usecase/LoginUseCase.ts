import { JwtProviderPort } from "../../domain/port/driven/adapter/JwtProviderPort";
import { UserRepositoryPort } from "../../domain/port/driven/adapter/UserRepositoryPort";

export class LoginUseCase {
  constructor(
    private readonly userRepository: UserRepositoryPort,
    private readonly jwtProvider: JwtProviderPort
  ) {}

  async login(username: string, password: string): Promise<string> {
    const user = await this.userRepository.findByUsername(username);
    if (!user) throw new Error('Usuario no encontrado');

    // Aquí validar password (puede ser con bcrypt si más adelante conectas BD)
    if (user.passwordHash !== password) throw new Error('Contraseña incorrecta');

    // Generar token con rol y user id
    return this.jwtProvider.generateToken({
      sub: user.id,
      role: user.role
    });
  }
}