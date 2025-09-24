const bdd = require('../config/bdd');

const productos = {
    getAll: (callback) => {
        bdd.query('SELECT * FROM producto', callback);
    },
    getId: (id, callback) => {
            bdd.query('SELECT * FROM producto WHERE id = ?', [id], callback);
    },
    getNombre: (nombre, callback) => {
    bdd.query('SELECT * FROM producto WHERE nombre = ?', [nombre], callback);
    },
    CrearProducto: (datos, callback) => {
    const { nombre, img , precio_unitario, stock } = datos;
    bdd.query(
        'INSERT INTO producto (nombre, img ,precio_unitario, stock) VALUES (?,?, ?, ?)',[nombre, img, precio_unitario, stock],callback);
    },

    Update: (id,datos ,callback) => {
        const { nombre, img , precio_unitario, stock } = datos;
        bdd.query('UPDATE producto SET nombre = ?,img =?, precio_unitario = ?, stock = ? WHERE id = ?', [nombre,img ,precio_unitario, stock, id], callback);
    },
    Delete: (id, callback) => {
            bdd.query('DELETE FROM producto WHERE id = ?', [id], callback);
    }
};

module.exports = productos;