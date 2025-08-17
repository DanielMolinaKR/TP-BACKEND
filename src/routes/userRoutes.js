
const express = require('express');     // Importa express
const router = express.Router();        // Crea un enrutador 
const authMiddleware = require('../middlewares/authMiddleware');    // Importa el middleware de autenticación
const { getMe, updateMe, deleteMe } = require('../controllers/userController');     // Importa las funciones del controlador de usuario

router.use(authMiddleware); // Aplica el middleware de autenticación a todas las rutas de abajo, Esto significa que para acceder a estas rutas el cliente debe enviar un token válido

router.get('/me', getMe);   // Ruta GET /api/users/me, Devuelve la información del usuario autenticado
router.put('/me', updateMe);    // Ruta PUT /api/users/me, Permite actualizar los datos del usuario autenticado
router.delete('/me', deleteMe); // Ruta DELETE /api/users/me, Permite eliminar la cuenta del usuario autenticado

module.exports = router;    // Exporta el enrutador para que pueda ser usado en el servidor principal
