import * as ventaDao from '../dao/venta.dao';
import { venta } from '../models/venta';

export const getVentas = async (): Promise<venta[]> => {
    try {
        let p = await ventaDao.Listar();
        return p;
    } catch (error) {
        throw error;
    }
}