import { Request, Response } from 'express';
import { LoginUseCase } from '../../../../application/usecase/LoginUseCase';


export class AuthController {
  constructor(private readonly loginUseCase: LoginUseCase) {}

   login = async (req: Request, res: Response) => {
    console.log("body recibido", req.body)
    const usernameOrEmail = req.body.username || req.body.email;
    const passwordOrContrasena = req.body.password || req.body.contrasena;
    try {
      const token = await this.loginUseCase.login(usernameOrEmail, passwordOrContrasena);
      res.json({ token });
    } catch (err) {
      res.status(401).json({ error: (err as Error).message });
    }
  }
}
