const express = require("express");
const router = express.Router();

const { clienteController } = require("../controller/clienteController");

router.get("/", clienteController.listarClientes);

router.post("/", clienteController.criarCliente);

router.put("/:idCliente", clienteController.atualizarCliente);

router.delete("/:idCliente", clienteController.deletarCliente);

module.exports = { clienteRoutes: router };