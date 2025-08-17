// src/config/database.js
const { Sequelize } = require('sequelize');     // Importamos la clase Sequelize del paquete "sequelize".
require('dotenv').config();     // Cargamos las variables de entorno que están en el archivo .env

const sequelize = new Sequelize(process.env.DB_NAME, process.env.DB_USER, process.env.DB_PASSWORD, {        //Creamos una instancia de Sequelize. los parametros que recibe son: Nombre de la base de datos , Usuario de la base de datos y Contraseña de ese usuario
    host: process.env.DB_HOST,      // Dirección del servidor (ej: localhost)
    port: process.env.DB_PORT || 3306,      // Puerto donde corre MySQL (3306 por defecto)
    dialect: 'mysql',       // Tipo de base de datos (en este caso MySQL)
    logging: false,     // Si está en true, muestra las consultas SQL en consola
    define: {           // Opciones por defecto para todos los modelos
        timestamps: true,       // Sequelize agrega automáticamente "createdAt" y "updatedAt"
        underscored: true,      // Convierte nombres en snake_case (ej: "user_name" en vez de "userName")
    },
});

module.exports = sequelize;     // Exportamos la instancia de Sequelize para poder usarla en otros archivos