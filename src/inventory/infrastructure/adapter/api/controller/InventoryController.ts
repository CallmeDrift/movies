import { GenerateReportUseCase } from "../../../../application/usecase/GenerateReportUseCase";
import { RegisterMovementUseCase } from "../../../../domain/port/driver/usecase/RegisterMovementUseCase";
import { Request, Response } from "express";

function formatBogotaTime(dateLike: string | Date): string {
  const d = new Date(dateLike);
  d.setHours(d.getHours() - 5); 
  return d.toISOString().replace('Z', '-05:00');
}


export default class InventoryController {
  constructor(
    private readonly registerMovementUseCase: RegisterMovementUseCase,
    private readonly generateReportUseCase: GenerateReportUseCase
  ) { }

  registerMovement = async (req: Request, res: Response): Promise<void> => {
    try {
      const { productCode, type, codigoProducto, tipoMovimiento } = req.body;
      const user = (req as any).user;

      if (!user) {
        res.status(401).json({ error: "No autorizado" });
        return;
      }

      
      const finalProductCode = productCode || codigoProducto;
      const finalType = type || tipoMovimiento;

      if (!finalProductCode || !finalType) {
        res.status(400).json({ error: "Faltan datos (codigoProducto, tipoMovimiento)" });
        return;
      }

      const movement = await this.registerMovementUseCase.execute({
        productCode: finalProductCode,
        type: finalType,
        userId: user.sub,
      });

      res.status(201).json({
        movimientoId: movement.id,
        codigoProducto: movement.productCode,
        tipoMovimiento: movement.type,
        timestamp: formatBogotaTime(movement.timestamp),
        usuarioId: movement.userId,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };

  generateReport = async (req: Request, res: Response): Promise<void> => {
    try {
      const { fecha } = req.query; // ahora usamos 'fecha'
      if (!fecha || typeof fecha !== 'string') {
        res.status(400).json({ error: "Missing 'fecha' query param (YYYY-MM-DD)" });
        return;
      }

      const report = await this.generateReportUseCase.execute(fecha as string);
      res.status(200).json(report);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
}