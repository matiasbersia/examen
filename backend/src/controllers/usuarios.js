const usuarios = require('../models/usuarios');

exports.getUsuario = (req, res) => {
    usuarios.getAll((err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
};

const bcrypt = require('bcryptjs');

exports.getUsuarioCrear = (req, res) => {
    const { email, contra, id_rol } = req.body;
    console.log('datos del controler:', { email, contra, id_rol });

    const salt = bcrypt.genSaltSync(10);
    const hash = bcrypt.hashSync(contra, salt);
    console.log('Contraseña hasheada:', hash);

    usuarios.getUsuarioCrear(email, hash, id_rol, (err, results) => {
        if (err) {
            console.error('Error en DB:', err);
            return res.status(500).json(err);
        }
        res.json(results);
    });
};


exports.getUsuarioId = (req, res) => {
    const id = req.params.id;
    usuarios.getId(id, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
};

exports.getUsuarioEmail = (req, res) => {
    const email = req.params.email;
    usuarios.getEmail(email, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json(results);
    });
};

exports.updateUsuario = (req, res) => {
    const id = req.params.id;
    const datos = req.body; 
    usuarios.Update(id, datos, (err, results) => {
        if(err) return res.status(500).json(err);
        res.json({ mensaje: 'Usuario actualizado', results });
    });
};

exports.deleteUsuario = (req, res) => {
    const id = parseInt(req.params.id); 
    usuarios.Delete(id, (err, results) => { 
        if (err) {
            console.error('Error al borrar ', err);
            return res.status(500).json(err);
        }
        res.json({ mensaje: 'Usuario eliminado', results });
    });
};
