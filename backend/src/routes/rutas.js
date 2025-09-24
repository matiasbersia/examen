const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuarios');
const productosController = require('../controllers/productos');
const pedidosController = require('../controllers/pedidos');
const pedido_producto_Controller = require('../controllers/pedido_producto');
const loginController = require('../controllers/login');

const verificarToken = require('../middleware/verificar_token');
const verificarRol = require('../middleware/proteger_rutas');


router.get('/usuarios', verificarToken, verificarRol([3]), usuariosController.getUsuario);
router.post('/usuarios', verificarToken, verificarRol([3]), usuariosController.getUsuarioCrear);
router.get('/usuarios/:id', verificarToken, verificarRol([3]), usuariosController.getUsuarioId);
router.get('/usuarios/email/:email', verificarToken, verificarRol([3]), usuariosController.getUsuarioEmail);
router.put('/usuarios/:id', verificarToken, verificarRol([3]), usuariosController.updateUsuario);
router.delete('/usuarios/:id', verificarToken, verificarRol([3]), usuariosController.deleteUsuario);



router.get('/productos', productosController.getProducto);
router.get('/productos/:id', verificarToken, verificarRol([2,3]), productosController.getProductoId);
router.get('/productos/nombre/:nombre', verificarToken, verificarRol([2,3]), productosController.getProductoNombre);
router.post('/productos', verificarToken, verificarRol([2,3]), productosController.crearProducto);
router.put('/productos/:id', verificarToken, verificarRol([2,3]), productosController.updateProducto);
router.delete('/productos/:id', verificarToken, verificarRol([2,3]), productosController.deleteProducto); 


router.get('/pedidos', verificarToken, verificarRol([2,3]), pedidosController.getPedido);
router.get('/pedidos/:id', verificarToken, verificarRol([2,3]), pedidosController.getPedidoId);
router.get('/pedidos/buscar', verificarToken, verificarRol([2,3]), pedidosController.getPedidoBuscar);// busca pr email y total y el total puede ser = < >
router.delete('/pedidos/:id', verificarToken, verificarRol([2,3]), pedidosController.deletePedido);



router.get('/pedido_producto', verificarToken, verificarRol([2,3]), pedido_producto_Controller.getPedido_producto);
router.get('/pedido_producto/:id', pedido_producto_Controller.getPedido_productoId);


router.post('/registro', loginController.registrar);
router.post('/login', loginController.login);


router.get('/principal', verificarToken, (req, res) => {
    res.json({ rol: req.user.id_rol, mensaje: `porfin andaaaa ${req.user.email}` });
});

router.get('/admin', verificarToken, (req, res) => {
    if (req.user.id_rol !== 2) return res.status(403).json({ error: 'No autorizado' });
    res.json({ mensaje: 'admin' });
});

router.get('/superAdmin', verificarToken, (req, res) => {
    if (req.user.id_rol !== 3) return res.status(403).json({ error: 'No autorizado' });
    res.json({ mensaje: 'superAdmin' });
});

router.get('/verificar', verificarToken, (req, res) => {
    res.json({ rol: req.user.id_rol });
});

module.exports = router;
