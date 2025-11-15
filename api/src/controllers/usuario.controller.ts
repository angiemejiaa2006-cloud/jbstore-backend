import * as usuarioDao from '../dao/usuario.dao';
import { usuario } from '../models/usuario';

export const getUsuarios = async (): Promise<usuario[]> => {
    try {
        let p = await usuarioDao.Listar();
        return p;
    } catch (error) {
        throw error;
    }
}