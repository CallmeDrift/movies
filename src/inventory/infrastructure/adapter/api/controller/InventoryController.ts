import { RegisterMovementUseCase } from "../../../../domain/port/driver/usecase/RegisterMovementUseCase";
import { Request, Response } from "express";

export default class InventoryController {
  constructor(private readonly registerMovementUseCase: RegisterMovementUseCase) { }

  registerMovement = async (req: Request, res: Response): Promise<void> => {
    try {
      const { productCode, type } = req.body;
      const user = (req as any).user; 

      if (!user) {
        res.status(401).json({ error: "No autorizado" });
        return;
      }

      if (!productCode || !type) {
        res.status(400).json({ error: "Faltan datos (productCode, type)" });
        return;
      }

      const movement = await this.registerMovementUseCase.execute({
        productCode,
        type,
        userId: user.sub,
      });

      res.status(201).json({
        movimientoId: movement.id,
        codigoProducto: movement.productCode,
        tipoMovimiento: movement.type,
        timestamp: movement.timestamp,
        usuarioId: movement.userId,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
}