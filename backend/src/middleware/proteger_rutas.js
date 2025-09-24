
module.exports = function(rolesPermitidos = []) {
    return (req, res, next) => {
    if (!req.user) return res.status(401).json({ error: 'Token no válido' });
    const rolUsuario = req.user.id_rol; 

    if (!rolesPermitidos.includes(rolUsuario)) {
        return res.status(403).json({ error: 'No autorizado' });
    }

    next();};
};
