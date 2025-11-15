import * as ventaController from '../controllers/venta.controller';
import express from 'express';

const router = express.Router();

router.get('/', (_, rs) => {
    ventaController.getVentas()
        .then(obj => {
            rs.json(obj);
        })
        .catch(e => {
            console.error(e);
            rs.status(500);
        })
});

export default router;
