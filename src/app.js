const express = require("express");
const app = express();

app.use(express.json());

// TODO: Ruta de prueba
app.get("/", (req, res) => {
  res.send("API de festivos funcionando");
});

// TODO: Ruta para insertar los datos automaticamente
app.use("/seed", require("./routes/seedRoutes"));

// Rutas reales (cuando las crees)
//app.use("/festivo", require("./routes/festivoRoutes"));

module.exports = app;
