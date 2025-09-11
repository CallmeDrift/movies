import { InventoryMovement } from "../../model/InventoryMovement";

export interface InventoryMovementRepositoryPort {
  save(movement: InventoryMovement): Promise<void>;
  findAll(): Promise<InventoryMovement[]>;
}