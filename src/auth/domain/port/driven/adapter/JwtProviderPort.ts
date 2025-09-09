export interface JwtProviderPort {
  generateToken(payload: any): string;
  verifyToken(token: string): any;
}
