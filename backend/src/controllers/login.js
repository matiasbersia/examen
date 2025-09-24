const bcrypt = require("bcrypt");
const login = require('../models/login');
const jwt = require("jsonwebtoken");
require('dotenv').config();

exports.registrar = (req, res) => {
    const { email, password} = req.body;
    console.log('en el controler:', req.body)
    login.getUsuarioEmail(email, async (err, results) => {
        if (err) return res.status(500).json(err);
        if (results.length > 0) {
            return res.status(400).json({ msg: "El email ya esta registrado" });
        }
        const hasheo = await bcrypt.hash(password, 10);

        login.getRegistro(email, hasheo, (err, results) => {
            if (err) return res.status(500).json(err);
            res.json({ msg: "Usuario registrado correctamente", results });
        });
    });
}

exports.login = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ msg: "Faltan datos" });
    }

    login.getUsuarioEmail(email, async (err, results) => {
        if (err) return res.status(500).json({ msg: "Error del servidor" });

        if (results.length === 0) {
            return res.status(400).json({ msg: "Usuario no encontrado" });
        }

        const usuario = results[0];

        const coincide = await bcrypt.compare(password, usuario.contraseña);
        if (!coincide) {
            return res.status(400).json({ msg: "Contraseña incorrecta" });
        }

        const token = jwt.sign(
            { id: usuario.id, email: usuario.email, id_rol: usuario.id_rol },
            process.env.JWT_SECRET, 
            { expiresIn: '20m' }
        );
        console.log("Usuario logueado:", usuario);
        console.log("Token generado:", token);

        res.status(200).json({ msg: "Login correcto", token });
    });
};

