const productos = require('../models/pedido_producto');

exports.getPedido_producto = (req, res) => {
    productos.getAll((err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
};

exports.getPedido_productoId = (req, res) => {
    const id = req.params.id;
    productos.getIdPedido(id, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
};
