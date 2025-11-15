import express from 'express';
import * as detalleVentaController from '../controllers/detalle_venta.controller';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const detalles = await detalleVentaController.getDetalle_ventas();
        res.json(detalles);
    } catch (error) {
        console.error('Error al obtener los detalles de venta:', error);
        res.status(500).json({ message: 'Error interno del servidor' });
    }
});

export default router;
