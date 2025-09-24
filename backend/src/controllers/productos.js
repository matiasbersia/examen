const productos = require('../models/productos');

exports.getProducto = (req, res) => {
    productos.getAll((err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
};

exports.getProductoId = (req, res) => {
    const id = req.params.id;
    productos.getId(id, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
};

exports.getProductoNombre = (req, res) => {
    const nombre = req.params.nombre;
    productos.getNombre(nombre, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
};

exports.crearProducto = (req, res) => {
    const datos = req.body; 
    productos.CrearProducto(datos, (err, results) => {
        if (err) return res.status(500).json(err);
        res.json({ mensaje: 'Producto creado', results });
    });
};


exports.updateProducto = (req, res) => {
    const id = req.params.id;
    const datos = req.body; 
    productos.Update(id, datos, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json({ mensaje: 'Producto actualizado', results });
    });
};

exports.deleteProducto = (req, res) => {
    const id = req.params.id;
    productos.Delete(id, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json({ mensaje: 'Producto eliminado', results });
    });
};
