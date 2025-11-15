import * as proveedor_productoDao from '../dao/proveedor_producto.dao';
import { proveedor_producto } from '../models/proveedor_producto';

export const getProveedor_productos = async (): Promise<proveedor_producto[]> => {
    try {
        let p = await proveedor_productoDao.Listar();
        return p;
    } catch (error) {
        throw error;
    }
}

export function getProveedor_producto() {
    throw new Error('Function not implemented.');
}
