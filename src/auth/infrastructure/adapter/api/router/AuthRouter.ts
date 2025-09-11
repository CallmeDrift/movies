
import AbstractRouter from '../../../../../api/domain/model/AbstractRouter';
import { AuthController } from '../controller/AuthController';

export default class AuthRouter extends AbstractRouter {
  constructor(private readonly authController: AuthController) {
    super('/api/v1.0/auth');
    this.routes();
  }

  protected override routes(): void {
    this.router.post('/login', this.authController.login);
  }
}