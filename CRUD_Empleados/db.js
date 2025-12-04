const mysql = require('mysql2');

const conexion = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'empleados_db'
});

conexion.connect(err => {
  if (err) {
    console.log("Error en la conexión:", err);
    return;
  }
  console.log("Conectado a MySQL correctamente.");
});

module.exports = conexion;
