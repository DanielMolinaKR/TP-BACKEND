// src/models/User.js
const { DataTypes, Model } = require('sequelize');      // Importa las clases necesarias de Sequelize
const sequelize = require('../config/database');        // Importa la conexión configurada a la base de datos

class User extends Model { }        // Crea la clase User que extiende Model (clase base de Sequelize para modelos)

User.init({         // Define el modelo "User"
    id: {           // Columna id: entero, sin signo, clave primaria, autoincremental
        type: DataTypes.INTEGER.UNSIGNED,
        primaryKey: true,
        autoIncrement: true,
    },
    name: {     // Columna name: texto obligatorio (no puede ser null)
        type: DataTypes.STRING,     // VARCHAR(255) por defecto
        allowNull: false,           // No se permite nulo
        validate: { notEmpty: true },   // No puede estar vacío
    },
    email: {       // Columna email: texto obligatorio, único, debe tener formato email
        type: DataTypes.STRING,
        unique: true,       // no se pueden repetir emails
        allowNull: false,
        validate: { isEmail: true },       // valida que sea un correo válido
    },
    password: {     // Columna password: texto obligatorio
        type: DataTypes.STRING,
        allowNull: false,
    }
}, {
    sequelize,          // conexión con la base de datos
    modelName: 'User',  // nombre del modelo en Sequelize
    tableName: 'users'  // nombre real de la tabla en la base de datos
});

module.exports = User;  // Exporta el modelo para que pueda usarse en controladores, middlewares, etc.
