import { JsonUserRepository } from "../../../../../auth/infrastructure/adapter/repository/JsonUserRepository";
import { GenerateReportUseCase } from "../../../../application/usecase/GenerateReportUseCase";
import { RegisterMovementUseCase } from "../../../../domain/port/driver/usecase/RegisterMovementUseCase";
import { JsonInventoryRepository } from "../../persistence/JsonInventoryRepository";
import InventoryController from "../controller/InventoryController";
import InventoryRouter from "../router/InventoryRouter";


export default class InventoryRouterFactory {
  static create(): InventoryRouter {

    const movementRepository = new JsonInventoryRepository();
    const userRepository = new JsonUserRepository();

    
    const registerMovementUseCase = new RegisterMovementUseCase(movementRepository);
    const generateReportUseCase = new GenerateReportUseCase(
      movementRepository,
      userRepository
    );

    const controller = new InventoryController(
      registerMovementUseCase,
      generateReportUseCase
    );

    return new InventoryRouter(controller);
  }
}