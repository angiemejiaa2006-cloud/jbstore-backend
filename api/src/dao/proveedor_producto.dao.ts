import getConnection from "../conexion/connection";
import { proveedor_producto } from "../models/proveedor_producto";

export const Listar = async (): Promise<proveedor_producto[]> => {
    try {
        let tsql = "SELECT * FROM proveedor_producto";
        const pool = await getConnection();
        let rs = await pool.query<proveedor_producto>(tsql);
        if (rs != undefined) {
            return rs.recordset;
        }
        return [];
    } catch (error) {
        throw error;
    }
}