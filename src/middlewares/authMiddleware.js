
const jwt = require('jsonwebtoken');        // Importa jsonwebtoken para verificar y decodificar los tokens JWT
const User = require('../models/user');     // Importa el modelo User para verificar que el usuario exista en la DB
require('dotenv').config();     // Carga las variables de entorno (.env)

const authMiddleware = async (req, res, next) => {      // Middleware de autenticación
    try {
        const authHeader = req.headers.authorization;       // Obtiene el header de autorización (ejemplo: "Bearer eyJh...")
        if (!authHeader || !authHeader.startsWith('Bearer ')) {     // Si no hay header o no empieza con "Bearer ", devuelve error
            return res.status(401).json({ message: 'No token provided' });
        }
        const token = authHeader.split(' ')[1];     // Extrae el token de la cabecera (parte después de "Bearer ")
        const payload = jwt.verify(token, process.env.JWT_SECRET);      // Verifica y decodifica el token con la clave secreta JWT

        const user = await User.findByPk(payload.id);       // Busca en la base de datos al usuario que corresponde al token
        if (!user) return res.status(401).json({ message: 'Usuario no encontrado' });   // Si no existe el usuario (ej: cuenta borrada), devuelve error

        req.user = user; // Si todo va bien, agrega el usuario a req para usarlo en los controladores
        next();          // Llama al siguiente middleware o controlador
    } catch (err) {
        return res.status(401).json({ message: 'Token inválido o expirado' });      // Si el token es inválido o expiró, devuelve error 401
    }
};

module.exports = authMiddleware;        // Exporta el middleware para usarlo en las rutas
