import * as productoController from '../controllers/producto.controller';
import express from 'express';

const router = express.Router();

router.get('/', (_, rs) => {
    productoController.getProductos()
        .then(obj => {
            rs.json(obj);
        })
        .catch(e => {
            console.error(e);
            rs.status(500);
        })
});

export default router;
