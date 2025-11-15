import getConnection from "../conexion/connection";
import { cliente } from "../models/cliente";

export const Listar = async (): Promise<cliente[]> => {
    try {
        let tsql = "SELECT * FROM cliente";
        const pool = await getConnection();
        let rs = await pool.query<cliente>(tsql);
        if (rs != undefined) {
            return rs.recordset;
        }
        return [];
    } catch (error) {
        throw error;
    }
}