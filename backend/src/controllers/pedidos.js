const productos = require('../models/pedidos');

exports.getPedido = (req, res) => {
    productos.getAll((err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
};

exports.getPedidoId = (req, res) => {
    const id = req.params.id;
    productos.getId(id, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
};

exports.getPedidoBuscar= (req, res) => {
    const { usuarios, total } = req.body;;
    productos.getBuscar(usuarios,total, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
};


exports.deletePedido = (req, res) => {
    const id = req.params.id;
    productos.delete(id, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json({ mensaje: 'Producto eliminado', results });
    });
};