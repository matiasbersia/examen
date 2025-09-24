const jwt = require('jsonwebtoken');
require('dotenv').config();

function verificarToken(req, res, next) {
    const authHeader = req.headers['authorization'];
    if (!authHeader) return res.status(401).json({ error: 'No hay token' });

    const token = authHeader.split(' ')[1]; 
    if (!token) return res.status(401).json({ error: 'Token mal formado' });

    jwt.verify(token, process.env.JWT_SECRET, (err, decoded) => {
        if (err) return res.status(403).json({ error: 'Token invalido o expirado' });

        req.user = decoded; 
        next();
    });
}

module.exports = verificarToken;
