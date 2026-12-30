# Sistema de Control de Rescate - API REST

API REST para el registro y gestión de rescates de animales, desarrollada con **Node.js**, **Express** y **MongoDB Atlas**.

## Tecnologías utilizadas
* **Node.js** y **Express** (Backend)
* **MongoDB Atlas** y **Mongoose** (Base de datos en la nube)
* **dotenv** y **cors** (Variables de entorno y permisos)
* **nodemon** (Desarrollo)
* **Postman** (Pruebas de endpoints)

## Estructura del proyecto
```text
backend/
├── src/
│   ├── config/db.js              # Conexión a MongoDB Atlas
│   ├── controllers/rescateController.js  # Lógica CRUD
│   ├── models/Rescate.js         # Esquema de datos en Mongoose
│   └── routes/rescateRoutes.js   # Definición de rutas
├── .gitignore
├── package.json
└── server.js                     # Punto de entrada del servidor
