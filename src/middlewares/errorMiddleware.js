
const errorMiddleware = (err, req, res, next) => {      // Middleware de manejo de errores
    console.error(err);         // Muestra el error completo en la consola (para debug del desarrollador)
    const status = err.status || 500;       // Toma el código de estado del error, o 500 si no se especificó
    const message = err.message || 'Error del servidor';        // Toma el mensaje del error, o un mensaje genérico si no existe
    res.status(status).json({ message });       // Devuelve la respuesta al cliente con el código de estado y el mensaje
};

module.exports = errorMiddleware;       // Exporta el middleware para usarlo en app.js o server.js

