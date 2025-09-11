import { RegisterMovementUseCase } from "../../../../domain/port/driver/usecase/RegisterMovementUseCase";
import { JsonInventoryRepository } from "../../persistence/JsonInventoryRepository";
import InventoryController from "../controller/InventoryController";
import InventoryRouter from "../router/InventoryRouter";

export default class InventoryRouterFactory {
  static create(): InventoryRouter {
    const repository = new JsonInventoryRepository();
    const useCase = new RegisterMovementUseCase(repository);
    const controller = new InventoryController(useCase);

    return new InventoryRouter(controller);
  }
}