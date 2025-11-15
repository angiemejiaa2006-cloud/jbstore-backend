import getConnection from "../conexion/connection";
import { producto } from "../models/producto";

export const Listar = async (): Promise<producto[]> => {
    try {
        let tsql = "SELECT * FROM producto";
        const pool = await getConnection();
        let rs = await pool.query<producto>(tsql);
        if (rs != undefined) {
            return rs.recordset;
        }
        return [];
    } catch (error) {
        throw error;
    }
}