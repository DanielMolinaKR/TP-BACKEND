
const bcrypt = require('bcrypt');       // Importa bcrypt, librería para encriptar contraseñas
const jwt = require('jsonwebtoken');    // Importa jsonwebtoken, librería para crear y verificar tokens JWT
const User = require('../models/user'); // Importa el modelo de usuario desde la carpeta models
require('dotenv').config();             // Carga las variables de entorno del archivo .env

const saltRounds = parseInt(process.env.SALT_ROUNDS || '10');   // Obtiene el número de rondas para el hash desde .env (por seguridad)

const register = async (req, res, next) => {    //Controlador: REGISTRO
    try {
        const { name, email, password } = req.body;     // Extrae los datos enviados en el body (nombre, email, password)
        if (!name || !email || !password) return res.status(400).json({ message: 'Faltan datos' });     // Si falta alguno de los tres datos, devuelve error 400 (faltan datos)

        const existing = await User.findOne({ where: { email } });      // Verifica si ya existe un usuario con ese email
        if (existing) return res.status(409).json({ message: 'El correo ya está registrado' });

        const hashed = await bcrypt.hash(password, saltRounds);     // Encripta la contraseña usando bcrypt y saltRounds
        const user = await User.create({ name, email, password: hashed });  // Crea el nuevo usuario en la base de datos con la contraseña encriptada

        const { password: _p, ...userData } = user.toJSON();        // Elimina la contraseña antes de enviar la respuesta al cliente
        res.status(201).json({ message: 'Usuario creado', user: userData });    // Devuelve un mensaje de éxito y los datos del usuario registrado
    } catch (err) {     
        next(err);      // Si ocurre un error, pasa al middleware de manejo de errores
    }
};

const login = async (req, res, next) => {       // Controlador: LOGIN
    try {
        const { email, password } = req.body;   // Extrae email y password del body
        if (!email || !password) return res.status(400).json({ message: 'Faltan datos' });  // Si falta alguno, error 400

        const user = await User.findOne({ where: { email } });      // Busca en la BD al usuario con ese email
        if (!user) return res.status(401).json({ message: 'Credenciales inválidas' });  // Si no existe, error 401 (credenciales invalidas)

        const match = await bcrypt.compare(password, user.password);    // Compara la contraseña enviada con la encriptada en la BD
        if (!match) return res.status(401).json({ message: 'Credenciales inválidas' });

        const token = jwt.sign({ id: user.id, email: user.email }, process.env.JWT_SECRET, { expiresIn: process.env.JWT_EXPIRES_IN || '1d' });  // Genera un token JWT con la info básica del usuario, // Usa la clave secreta del .env y un tiempo de expiración

        res.json({ message: 'Autenticado', token });    // Devuelve el token al cliente
    } catch (err) {
        next(err);      // Si ocurre un error, pasa al middleware de manejo de errores
    }
};

module.exports = { register, login };   // Exporta las funciones para usarlas en las rutas
