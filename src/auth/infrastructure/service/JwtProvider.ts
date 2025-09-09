import jwt from 'jsonwebtoken';
import { JwtProviderPort } from '../../domain/port/driven/adapter/JwtProviderPort';

export class JwtProvider implements JwtProviderPort {
  private secret = process.env['JWT_SECRET'] || 'supersecret';

  generateToken(payload: any): string {
    return jwt.sign(payload, this.secret, { expiresIn: '1h' });
  }

  verifyToken(token: string): any {
    return jwt.verify(token, this.secret);
  }
}
