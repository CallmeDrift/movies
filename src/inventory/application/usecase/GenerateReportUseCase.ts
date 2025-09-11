import { InventoryMovementRepositoryPort } from "../../domain/port/driven/InventoryMovementRepositoryPort";
import { InventoryMovement } from "../../domain/model/InventoryMovement";

export class GenerateReportUseCase {
  constructor(private readonly movementRepository: InventoryMovementRepositoryPort) {}

  async execute(date: string): Promise<any[]> {
    const movements: InventoryMovement[] = await this.movementRepository.findAll();

    return movements
      .filter((m) => {
        const movementDate = new Date(m.timestamp).toISOString().split("T")[0];
        return movementDate === date;
      })
      .map((m) => ({
        codigoProducto: m.productCode,
        hora: (() => {
          const timePart = new Date(m.timestamp).toISOString().split("T")[1];
          return timePart ? timePart.split("Z")[0] : "";
        })(), // solo hora
        tipoMovimiento: m.type,
        usuarioId: m.userId,
      }));
  }
}
