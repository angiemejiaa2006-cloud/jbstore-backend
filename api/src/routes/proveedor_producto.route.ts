import express from 'express';
import * as proveedor_productoController from '../controllers/proveedor_producto.controller';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const detalles = await proveedor_productoController.getProveedor_productos();
        res.json(detalles);
    } catch (error) {
        console.error('Error al obtener los detalles de venta:', error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
});

export default router;
