import getConnection from "../conexion/connection";
import { venta } from "../models/venta";

export const Listar = async (): Promise<venta[]> => {
    try {
        let tsql = "SELECT * FROM venta";
        const pool = await getConnection();
        let rs = await pool.query<venta>(tsql);
        if (rs != undefined) {
            return rs.recordset;
        }
        return [];
    } catch (error) {
        throw error;
    }
}