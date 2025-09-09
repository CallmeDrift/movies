import { LoginUseCase } from "../../../../application/usecase/LoginUseCase"
import { JwtProvider } from "../../../service/JwtProvider"
import { InMemoryUserRepository } from "../../repository/InMemoryUserRepository";
import { AuthController } from "../controller/AuthController"
import AuthRouter from "../router/AuthRouter"

export default class AuthRouterFactory {
  static create(): AuthRouter {
    const userRepo = new InMemoryUserRepository()
    const jwtProvider = new JwtProvider()
    const loginUseCase = new LoginUseCase(userRepo, jwtProvider)
    const authController = new AuthController(loginUseCase)
    return new AuthRouter(authController)
  }
}