import { Request, Response, NextFunction, RequestHandler } from 'express';
import { JwtProvider } from '../../../service/JwtProvider';
import { JwtPayload } from 'jsonwebtoken';


const jwtProvider = new JwtProvider();

export function authenticate(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers['authorization']
  if (!authHeader) {
    res.status(401).json({ error: 'No token provided' })
    return
  }

  // Manejar posible array (raro) o string
  const header = Array.isArray(authHeader) ? authHeader[0] : authHeader as string
  const parts = header.split(' ')
  if (parts.length !== 2 || parts[0] !== 'Bearer') {
    res.status(401).json({ error: 'Invalid authorization format' })
    return
  }

  const token = parts[1]
  if (!token) {
    res.status(401).json({ error: 'No token provided' })
    return
  }

  try {
    const payload = jwtProvider.verifyToken(token) as JwtPayload
    // Guarda info útil en req.user para usar en controladores / authorize
    ;(req as any).user = payload
    next()
    return
  } catch (err) {
    res.status(403).json({ error: 'Invalid token' })
    return
  }
}

// --- authorize middleware factory ---
export const authorize = (roles: string[]): RequestHandler => {
  return (req: Request, res: Response, next: NextFunction): void => {
    const user = (req as any).user as JwtPayload | undefined
    if (!user) {
      res.status(401).json({ error: 'Not authenticated' })
      return
    }

    if (!user['role'] || !roles.includes(user['role'])) {
      res.status(403).json({ error: 'Forbidden: insufficient role' })
      return
    }

    next()
    return
  }
}