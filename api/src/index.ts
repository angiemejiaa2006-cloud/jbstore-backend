import express from 'express';
import cors from 'cors';
import clienteRouter from './routes/cliente.route'
import productoRouter from './routes/producto.ruote'
import proveedortoRouter from './routes/proveedor.route'
import usuarioRouter from './routes/usuario.route'
import detalle_ventaRouter from './routes/detalle_venta.route'
import proveedor_productoReouter from './routes/proveedor_producto.route'
import ventaRouter from './routes/venta.route'

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use('/cliente', clienteRouter);
app.use('/producto', productoRouter);
app.use('/proveedor', proveedortoRouter);
app.use('/usuario', usuarioRouter);
app.use('/detalle_venta', detalle_ventaRouter);
app.use('/proveedor_producto', proveedor_productoReouter);
app.use('/venta', ventaRouter);

app.listen(PORT, () => {
    console.log(`Esuchando el puerto ${PORT}`);
});