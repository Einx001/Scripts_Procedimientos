const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Rutas
const empleadosRoutes = require('./routes/empleados');
app.use('/empleados', empleadosRoutes);

// Inicio del servidor
app.listen(3000, () => {
  console.log("Servidor en http://localhost:3000");
});
