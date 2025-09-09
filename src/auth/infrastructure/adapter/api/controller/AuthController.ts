import { Request, Response } from 'express';
import { LoginUseCase } from '../../../../application/usecase/LoginUseCase';


export class AuthController {
  constructor(private readonly loginUseCase: LoginUseCase) {}

   login = async (req: Request, res: Response) => {
    console.log("body recibido", req.body)
    const { username, password } = req.body;
    try {
      const token = await this.loginUseCase.login(username, password);
      res.json({ token });
    } catch (err) {
      res.status(401).json({ error: (err as Error).message });
    }
  }
}
