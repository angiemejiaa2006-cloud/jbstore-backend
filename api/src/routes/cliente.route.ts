import * as clienteController from '../controllers/cliente.controller';
import express from 'express';

const router = express.Router();

router.get('/', (_, rs) => {
    clienteController.getClientes()
        .then(obj => {
            rs.json(obj);
        })
        .catch(e => {
            console.error(e);
            rs.status(500);
        })
});

export default router;
