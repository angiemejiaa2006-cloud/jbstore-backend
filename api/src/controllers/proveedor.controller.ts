import * as proveedorDao from '../dao/proveedor.dao';
import { proveedor } from '../models/proveedor';

export const getProveedores = async (): Promise<proveedor[]> => {
    try {
        let p = await proveedorDao.Listar();
        return p;
    } catch (error) {
        throw error;
    }
}