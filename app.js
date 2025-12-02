const express = require("express");
require("dotenv").config();
const app = express();
const { clienteRoutes } = require("./src/routes/clienteRoutes");
const { pedidoRoutes } = require("./src/routes/pedidoRoutes");

const PORT = 8081;

app.use(express.json());


app.use("/clientes", clienteRoutes);
app.use("/pedidos", pedidoRoutes);

app.get("/", (req, res) => {
    res.send("API Rápido & Seguro Logística funcionando!");
});

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});