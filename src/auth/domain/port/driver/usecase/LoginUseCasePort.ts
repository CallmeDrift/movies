export interface LoginUseCasePort {
  login(username: string, password: string): Promise<string>; // retorna el JWT
}
