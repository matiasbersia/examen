const bdd = require('../config/bdd');

const pedido_producto = {
    getAll: (callback) => {
        bdd.query('SELECT * FROM pedido_producto', callback);
    },
    getIdPedido: (id, callback) => {
            bdd.query('SELECT pedido_producto.id_producto,producto.nombre, pedido_producto.cantidad, producto.precio_unitario FROM pedido_producto JOIN producto ON pedido_producto.id_producto = producto.id WHERE pedido_producto.id_pedido = ?', [id], callback);
    },
    
};

module.exports = pedido_producto;