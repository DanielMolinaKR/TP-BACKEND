
const bcrypt = require('bcrypt');       // Importa bcrypt para encriptar contraseñas (en caso de actualización)
const User = require('../models/user'); // Importa el modelo User para interactuar con la tabla de usuarios
require('dotenv').config();             // Carga las variables de entorno (.env)
const saltRounds = parseInt(process.env.SALT_ROUNDS || '10');   // Define cuántas rondas de encriptación usar (desde .env o 10 por defecto)

const getMe = async (req, res, next) => {   // Obtener datos del usuario autenticado
    try {
        const user = req.user.toJSON();     // req.user viene cargado desde el middleware de autenticación
        delete user.password;               // Elimina la contraseña antes de devolver el usuario
        res.json({ user });                 // Devuelve los datos del usuario autenticado
    } catch (err) { next(err); }            // pasa el error al manejador global
};

const updateMe = async (req, res, next) => {    // Actualizar datos del usuario autenticado
    try {
        const { name, email, password } = req.body;     // Extrae posibles cambios desde el body
        const user = req.user;          // El usuario actual está en req.user gracias al middleware

        if (email && email !== user.email) {    // Si el email cambia, hay que verificar que no exista en otro usuario
            const exists = await User.findOne({ where: { email } });
            if (exists && exists.id !== user.id) return res.status(409).json({ message: 'El correo ya está en uso' });  // Si existe y no es el mismo usuario, error 409 (conflicto)
        }

        if (name) user.name = name;     // Actualiza nombre si se envió
        if (email) user.email = email;  // Actualiza email si se envió
        if (password) {                 // Si se envió nueva contraseña, encripta antes de guardar
            const hashed = await bcrypt.hash(password, saltRounds);
            user.password = hashed;
        }

        await user.save();      // Guarda los cambios en la base de datos
        const u = user.toJSON();    // Prepara la respuesta eliminando la contraseña
        delete u.password;
        res.json({ message: 'Usuario actualizado', user: u });  // Devuelve mensaje de éxito y los datos actualizados
    } catch (err) { next(err); }
};

const deleteMe = async (req, res, next) => {        // Eliminar cuenta del usuario autenticado
    try {
        await req.user.destroy();       // Elimina el registro de usuario de la base de datos
        res.json({ message: 'Cuenta eliminada' });      // Devuelve confirmación
    } catch (err) { next(err); }
};

module.exports = { getMe, updateMe, deleteMe };     // Exporta las funciones para usarlas en las rutas
