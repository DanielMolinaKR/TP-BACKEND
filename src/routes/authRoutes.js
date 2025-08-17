
const express = require('express');     // Importa express
const router = express.Router();        // Crea un enrutador de express 
const { register, login } = require('../controllers/authController');   // Importa los controladores que manejarán las peticiones

router.post('/register', register);     // Define la ruta para registrar un usuario, Cuando alguien haga POST a /api/auth/register -> se ejecuta "register"
router.post('/login', login);   // Define la ruta para iniciar sesión, // Cuando alguien haga POST a /api/auth/login -> se ejecuta "login"

module.exports = router;    // Exporta el enrutador para poder usarlo en app.js o server.js
