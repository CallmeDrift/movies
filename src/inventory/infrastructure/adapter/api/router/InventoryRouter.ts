import AbstractRouter from "../../../../../api/domain/model/AbstractRouter";
import { authenticate, authorize } from "../../../../../auth/infrastructure/adapter/api/middleware/AuthMiddleware";
import InventoryController from "../controller/InventoryController";

export default class InventoryRouter extends AbstractRouter {
  constructor(private readonly inventoryController: InventoryController) {
    super("/api");
    this.routes();
  }

  protected routes(): void {
    this.router.post(
      "/v1.0/inventory/movements",
      authenticate,
      authorize(["inventory_operator", "inventory_manager", "administrator"]),
      this.inventoryController.registerMovement
    );

    this.router.get(
      "/v1/inventory/movements/report",
      authenticate,
      authorize(["inventory_manager", "administrator"]),
      this.inventoryController.generateReport
    );
  }
}