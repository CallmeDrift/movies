export class InventoryMovement {
  constructor(
    public readonly id: string,
    public readonly productCode: string,
    public readonly type: 'ENTRADA' | 'SALIDA',
    public readonly userId: string,
    public readonly timestamp: Date
  ) {}
}