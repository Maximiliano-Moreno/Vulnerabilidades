// Código VULNERABLE (SQL Injection)
const usuario = "admin"; // Simulando el input del usuario
const query = "SELECT * FROM usuarios WHERE user = '" + usuario + "'";
db.execute(query);