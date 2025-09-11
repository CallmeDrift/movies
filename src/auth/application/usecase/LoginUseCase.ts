import { JwtProviderPort } from "../../domain/port/driven/adapter/JwtProviderPort";
import { UserRepositoryPort } from "../../domain/port/driven/adapter/UserRepositoryPort";
import bcrypt from "bcryptjs";
export class LoginUseCase {
  constructor(
    private readonly userRepository: UserRepositoryPort,
    private readonly jwtProvider: JwtProviderPort
  ) { }

  async login(username: string, password: string): Promise<string> {
    const user = await this.userRepository.findByUsername(username);
    if (!user) throw new Error("Usuario no encontrado");

    // ✅ Comparamos el password plano con el hash almacenado
    const isMatch = await bcrypt.compare(password, user.passwordHash);
    if (!isMatch) throw new Error("Contraseña incorrecta");

    return this.jwtProvider.generateToken({
      sub: user.id,
      role: user.role,
    });
  }
}