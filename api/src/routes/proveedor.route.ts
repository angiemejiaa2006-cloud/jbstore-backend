import * as proveedorController from '../controllers/proveedor.controller';
import express from 'express';

const router = express.Router();

router.get('/', (_, rs) => {
    proveedorController.getProveedores()
        .then(obj => {
            rs.json(obj);
        })
        .catch(e => {
            console.error(e);
            rs.status(500);
        })
});

export default router;
