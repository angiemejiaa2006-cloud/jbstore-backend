import * as clienteDao from '../dao/cliente.dao';
import { cliente } from '../models/cliente';

export const getClientes = async (): Promise<cliente[]> => {
    try {
        let p = await clienteDao.Listar();
        return p;
    } catch (error) {
        throw error;
    }
}