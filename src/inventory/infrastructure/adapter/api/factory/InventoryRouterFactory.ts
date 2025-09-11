import { GenerateReportUseCase } from "../../../../application/usecase/GenerateReportUseCase";
import { RegisterMovementUseCase } from "../../../../domain/port/driver/usecase/RegisterMovementUseCase";
import { JsonInventoryRepository } from "../../persistence/JsonInventoryRepository";
import InventoryController from "../controller/InventoryController";
import InventoryRouter from "../router/InventoryRouter";

export default class InventoryRouterFactory {
  static create(): InventoryRouter {
    const repository = new JsonInventoryRepository();

    const registerMovementUseCase = new RegisterMovementUseCase(repository);
    const generateReportUseCase = new GenerateReportUseCase(repository);

    const controller = new InventoryController(
      registerMovementUseCase,
      generateReportUseCase
    );

    return new InventoryRouter(controller);
  }
}