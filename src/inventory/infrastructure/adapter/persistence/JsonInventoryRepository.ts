import { InventoryMovement } from "../../../domain/model/InventoryMovement";
import { InventoryMovementRepositoryPort } from "../../../domain/port/driven/InventoryMovementRepositoryPort";
import { promises as fs } from "fs";
import path from "path";

export class JsonInventoryRepository implements InventoryMovementRepositoryPort {
  private readonly filePath: string;

  constructor() {
    this.filePath = path.join(process.cwd(), "database", "movements.json");
  }

  private async readFile(): Promise<InventoryMovement[]> {
    try {
      const data = await fs.readFile(this.filePath, "utf-8");
      return JSON.parse(data) as InventoryMovement[];
    } catch {
      return [];
    }
  }

  private async writeFile(movements: InventoryMovement[]): Promise<void> {
    await fs.writeFile(this.filePath, JSON.stringify(movements, null, 2), "utf-8");
  }

  async save(movement: InventoryMovement): Promise<void> {
    const movements = await this.readFile();
    movements.push(movement);
    await this.writeFile(movements);
  }

  async findAll(): Promise<InventoryMovement[]> {
    return this.readFile();
  }
}