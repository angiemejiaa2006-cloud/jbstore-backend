import * as productoDao from '../dao/producto.dao';
import { producto } from '../models/producto';

export const getProductos = async (): Promise<producto[]> => {
    try {
        let p = await productoDao.Listar();
        return p;
    } catch (error) {
        throw error;
    }
}