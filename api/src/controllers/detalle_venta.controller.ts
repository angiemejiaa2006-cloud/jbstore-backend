import * as detalle_ventaDao from '../dao/detalle_venta.dao';
import { detalle_venta } from '../models/detalle_venta';

export const getDetalle_ventas = async (): Promise<detalle_venta[]> => {
    try {
        let p = await detalle_ventaDao.Listar();
        return p;
    } catch (error) {
        throw error;
    }
}

export function getdetalle_venta() {
    throw new Error('Function not implemented.');
}
