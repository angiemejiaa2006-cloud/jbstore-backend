import getConnection from "../conexion/connection";
import { detalle_venta } from "../models/detalle_venta";

export const Listar = async (): Promise<detalle_venta[]> => {
    try {
        let tsql = "SELECT * FROM detalle_venta";
        const pool = await getConnection();
        let rs = await pool.query<detalle_venta>(tsql);
        if (rs != undefined) {
            return rs.recordset;
        }
        return [];
    } catch (error) {
        throw error;
    }
}