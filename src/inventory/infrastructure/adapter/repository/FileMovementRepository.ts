import fs from "fs";
import path from "path";
import { InventoryMovement } from "../../../domain/model/InventoryMovement";
import { InventoryMovementRepositoryPort } from "../../../domain/port/driven/InventoryMovementRepositoryPort";

export class FileInventoryMovementRepository implements InventoryMovementRepositoryPort {
  private filePath = path.join(__dirname, "../../../../../database/movements.json");

  async save(movement: InventoryMovement): Promise<void> {
    const data = fs.existsSync(this.filePath)
      ? JSON.parse(fs.readFileSync(this.filePath, "utf-8"))
      : [];
    data.push(movement);
    fs.writeFileSync(this.filePath, JSON.stringify(data, null, 2));
  }

  async findAll(): Promise<InventoryMovement[]> {
    if (!fs.existsSync(this.filePath)) return [];
    return JSON.parse(fs.readFileSync(this.filePath, "utf-8")) as InventoryMovement[];
  }
}
