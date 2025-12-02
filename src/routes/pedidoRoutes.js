const express = require("express");
const router = express.Router();

const { pedidoController } = require("../controller/pedidoController");

//Listar todos 
router.get("/", pedidoController.listarPedidos);

// Criar novo
router.post("/", pedidoController.criarPedido);

// Atualizar existente
router.put("/:idPedido", pedidoController.atualizarPedido);

router.delete("/:idPedido", pedidoController.deletarPedido);

module.exports = { pedidoRoutes: router };