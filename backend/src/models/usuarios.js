const bdd = require('../config/bdd');
const { getUsuario } = require('../controllers/usuarios');
const { getIdDelete } = require('./productos');

const usuarios = {
    getAll: (callback) => {
        bdd.query('SELECT * FROM usuarios', callback);
    },
    getUsuarioCrear:(email,contraseña,id_rol,callback)=>{
        bdd.query('INSERT INTO usuarios (email, contraseña, id_rol) VALUES (?,?,?)',[email,contraseña,id_rol],callback)
    },
    getId: (id, callback) => {
            bdd.query('SELECT * FROM usuarios WHERE id = ?', [id], callback);
    },
    getEmail: (email, callback) => {
    bdd.query('SELECT * FROM usuarios WHERE email = ?', [email], callback);
    },
    Update: (id,datos, callback) => {
        const { email, contra, id_rol } = datos;
        bdd.query('UPDATE usuarios SET email=?,contraseña=?,id_rol=?  WHERE id = ?', [email, contra, id_rol, id], callback);
    },
    Delete: (id, callback) => {
            bdd.query('DELETE FROM usuarios WHERE id = ?', [id], callback);
    }
};



module.exports = usuarios;