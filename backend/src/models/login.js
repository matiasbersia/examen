const bdd = require('../config/bdd');

const login = {
    getRegistro: (email, contraseña, rol, callback) => {
        bdd.query(
            'INSERT INTO usuarios (email, contraseña, id_rol) VALUES (?, ?, ?)',
            [email, contraseña, 1],
            callback
        );
    },
    getUsuarioEmail: (email, callback) => {
        bdd.query(
            'SELECT * FROM usuarios WHERE email = ?',
            [email],
            callback
        );
    }
};

module.exports = login;
