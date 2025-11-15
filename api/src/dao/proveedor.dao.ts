import getConnection from "../conexion/connection";
import { proveedor } from "../models/proveedor";

export const Listar = async (): Promise<proveedor[]> => {
    try {
        let tsql = "SELECT * FROM proveedor";
        const pool = await getConnection();
        let rs = await pool.query<proveedor>(tsql);
        if (rs != undefined) {
            return rs.recordset;
        }
        return [];
    } catch (error) {
        throw error;
    }
}