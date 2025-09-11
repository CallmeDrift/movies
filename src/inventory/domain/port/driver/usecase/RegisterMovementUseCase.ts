import { InventoryMovement } from "../../../model/InventoryMovement";
import { InventoryMovementRepositoryPort } from "../../driven/InventoryMovementRepositoryPort";

interface RegisterMovementRequest {
  productCode: string;
  type: 'ENTRADA' | 'SALIDA';
  userId: string;
}

export class RegisterMovementUseCase {
  constructor(private readonly repository: InventoryMovementRepositoryPort) {}

  async execute(request: RegisterMovementRequest): Promise<InventoryMovement> {
    const id = `${Date.now()}-${Math.floor(Math.random() * 1000)}`;

    const movement = new InventoryMovement(
      id,
      request.productCode,
      request.type,
      request.userId,
      new Date()
    );

    await this.repository.save(movement);
    return movement;
  }
}