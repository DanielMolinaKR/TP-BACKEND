
const express = require('express');     // Importa el framework Express para crear el servidor web
const path = require('path');           // Importa el módulo 'path' de Node.js para manejar rutas de archivos y carpetas
require('dotenv').config();             // Carga variables de entorno desde un archivo .env

const sequelize = require('./config/database');     // Importa la configuración de la base de datos (Sequelize)
const authRoutes = require('./routes/authRoutes');  // Importa las rutas de autenticación (login, registro, etc.)
const userRoutes = require('./routes/userRoutes');  // Importa las rutas de usuarios (CRUD de usuarios)
const errorMiddleware = require('./middlewares/errorMiddleware');   // Importa el middleware de manejo de errores personalizado
const User = require('./models/user');      // Importa el modelo de usuario (definición de la tabla y esquema en DB)

const app = express();      // Crea la instancia de la aplicación Express
app.use(express.json());    // Middleware para parsear JSON en el body de las solicitudes
app.use(express.urlencoded({ extended: true }));    // Middleware para parsear datos codificados en URL (formularios HTML)

// configuración EJS
app.set('views', path.join(__dirname, 'views'));    // Define la carpeta donde se encuentran las vistas (templates)
app.set('view engine', 'ejs');      // Define EJS como motor de plantillas
app.use(express.static(path.join(__dirname, 'public')));      // Sirve archivos estáticos (CSS, JS, imágenes) desde la carpeta 'public'

// Rutas API
app.use('/api/auth', authRoutes);   // Todas las rutas que comiencen con /api/auth usarán authRoutes
app.use('/api/users', userRoutes);  // Todas las rutas que comiencen con /api/users usarán userRoutes

// Ruta para frontend EJS
app.get('/', (req, res) => {   // Ruta principal del sitio web, renderiza la vista 'index.ejs'
    res.render('index');
});

// Manejo errores
app.use(errorMiddleware);       // Middleware global para capturar y manejar errores

// Sincronizar DB y arrancar servidor
const PORT = process.env.PORT || 3000;      // Obtiene el puerto desde variables de entorno o usa 3000 por defecto
(async () => {          // Función autoejecutable asincrónica para iniciar la app
    try {
        await sequelize.authenticate();     // Prueba la conexión con la base de datos
        console.log('Conectado a la DB.');
        await sequelize.sync({ alter: true });  // 'alter: true' actualiza las tablas según los modelos
        app.listen(PORT, () => console.log(`Server en puerto ${PORT}`));    // Arranca el servidor Express en el puerto definido
    } catch (err) {
        console.error('No se pudo iniciar la app', err);    // Captura errores de conexión a DB o de inicio del servidor
    }
})();
