const mysql = require("mysql2");

const conexion = mysql.createConnection({
  host: "localhost",    // siempre localhost desde tu PC
  port: 3309,           // el puerto que mapeaste al contenedor
  user: "root",         // usuario que definiste
  password: "12345",    // contraseña que pusiste
  database: "sql_examen"// la base de datos que creaste
});

conexion.connect(err => {
  if (err) throw err;
  console.log("Conectado a MySQL en Docker!");
});