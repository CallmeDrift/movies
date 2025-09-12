import { UserRepositoryPort } from "../../../auth/domain/port/driven/adapter/UserRepositoryPort";
import { InventoryMovement } from "../../domain/model/InventoryMovement";
import { InventoryMovementRepositoryPort } from "../../domain/port/driven/InventoryMovementRepositoryPort";


export class GenerateReportUseCase {
  constructor(
    private readonly movementRepository: InventoryMovementRepositoryPort,
    private readonly userRepository: UserRepositoryPort
  ) {}

  async execute(date: string): Promise<{ fechaReporte: string; movimientos: any[] }> {
    const movements: InventoryMovement[] = await this.movementRepository.findAll();

    const filtered = movements.filter((m) => {
      const movementDate = new Date(m.timestamp).toISOString().split("T")[0];
      return movementDate === date;
    });

    const enriched = await Promise.all(
      filtered.map(async (m) => {
        const user = await this.userRepository.findById(m.userId);

        const d = new Date(m.timestamp);
        d.setHours(d.getHours());

        return {
          codigoProducto: m.productCode,
          hora: (() => {
            const timePart = d.toISOString().split("T")[1];
            return timePart ? timePart.split("Z")[0] : ""; // solo hora corregida
          })(),
          tipoMovimiento: m.type,
          usuarioId: m.userId,
          nombreUsuario: user
            ? (user as any).name || (user as any).nombreUsuario
            : "Desconocido",
        };
      })
    );

    return {
      fechaReporte: date,
      movimientos: enriched,
    };
  }
}