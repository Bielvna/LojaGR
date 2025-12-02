const { pedidoModels } = require("../models/pedidoModels");
const { clienteModels } = require("../models/clienteModels");

const pedidoController = {
    /**
     * Controlador que lista todos os pedidos do banco de dados.
     * 
     * @async
     * @function listarProdutos
     * @param {object} req - objeto da requisição (recebido do cliente HTTP)
     * @param {object} res - objeto da resposta (enviando ao cliente HTTP)
     * @returns {Promise<void>} Retorna uma resposta JSON com a lista de pedidos.
     * @throws Mostra no console e retorna o erro 500 se ocorrer falha ao buscar os pedidos.
     */
    listarPedidos: async (req, res) => {
        try {
            const pedido = await pedidoModels.buscarTodos();

            res.status(200).json(pedido);
        } catch (error) {
            console.error("Erro ao listar pedidos:", error);
            res.status(500).json({ erro: "Erro interno no servidor ao listar o pedidos!" });
        }
    },

    criarPedido: async (req, res) => {
        try {

            const { idCliente, dataPedido, tipoEntrega, distancia, peso, valorKM, valorKG } = req.body;

            if (idCliente == undefined || !dataPedido == undefined || !tipoEntrega == undefined|| !distancia == undefined || !peso == undefined || !valorKM == undefined || !valorKG == undefined || itens.length < 1) {
                return res.status(400).json({ erro: "Campos obrigatóros não preenchidos!" });
            }

            if (tipoEntrega !== "normal" && tipoEntrega !== "urgente") {
              return res.status(400).json({ erro: "Tipo de entrega inválido!" });
          }

            if (idCliente.length != 36) {
                return res.status(400).json({ erro: "ID do cliente inválido!" });
            }

            const cliente = await clienteModels.buscarUm(idCliente);

            if (!cliente || cliente.length != 1) {
                return res.status(404).json({ erro: "Cliente não encontrado!" })
            }

            for (const item of itens) {
                const { idProduto, qtdItem } = item;

                if (idProduto == undefined || qtdItem == undefined) {
                    return res.status(400).json({ erro: "Campos obrigatóros não preenchidos!" });
                }

                if (idProduto.length != 36) {
                    return res.status(400).json({ erro: "id do produto inválido!" });
                }

                const produto = await produtoModels.buscarUm(idProduto);
                if (!produto || produto.length != 1) {
                    return res.status(400).json({ erro: "Produto não encontrado!" });
                }

            }

            let valorDistancia = distancia * valorKM;

            let valorPeso = peso * valorKG;

            let valorBase = valorDistancia + valorPeso;

            let acrescimo = 0;

            if (tipoEntrega === "urgente") {
                acrescimo = valorBase * 0.20; 
            }

            let valorFinal = valorBase + acrescimo;

            if (valorFinal > 500) {
                valorFinal = valorFinal * 0.90;
            }

            if (peso > 50) {
                valorFinal += 15;
            }

            await pedidoModels.inserirPedido( idCliente, dataPedido, tipoEntrega, distancia, peso, valorKM, valorKG, { itens });

            res.status(201).json({ message: "Pedido cadastrado com sucesso!" });

        } catch (error) {
            console.error("Erro ao cadastrar pedidos:", error);
            res.status(500).json({ erro: "Erro interno no servidor ao cadastrar os pedidos!" });
        }
    },

    atualizarPedido: async (req, res) => {
        try {
            const { idPedido } = req.params;
            const {  idCliente, dataPedido, tipoEntrega, distancia, peso, valorKM, valorKG  } = req.body;

            if (idPedido.length != 36) {
                return res.status(400).json({ erro: "id do pedido inválido" });
            }

            const pedido = await pedidoModels.buscarUm(idPedido);

            if (!pedido || pedido.length !== 1) {
                return res.status(404).json({ erro: "Pedido não encontrado!" });
            }

            if (idCliente) {
                if (idCliente.length !== 36) {
                    return res.status(404).json({ erro: "id do cliente inválido!" });
                }

                const cliente = await clienteModels.buscarUm(idCliente);

                if (cliente || cliente.length !== 1) {
                    return res.status(404).json({ erro: "Cliente não encontrado!" });
                }

            }

            const pedidoAtual = pedido[0];

            const idClienteAtualizado = idCliente ?? pedidoAtual.idCliente;
            const dataPedidoAtualizado = dataPedido ?? pedidoAtual.dataPedido;
            const tipoEntregaAtualizado = tipoEntrega ?? pedidoAtual.tipoEntrega;
            const distanciaAtualizado = distancia ?? pedidoAtual.distancia;
            const pesoAtualizado = peso ?? pedidoAtual.peso;
            const valorKMAtualizado = valorKM ?? pedidoAtual.valorKM;
            const valorKGAtualizado = valorKG ?? pedidoAtual.valorKG;

            await pedidoModels.atualizarPedido(idPedido, idClienteAtualizado, dataPedidoAtualizado, tipoEntregaAtualizado, distanciaAtualizado, pesoAtualizado, valorKMAtualizado, valorKGAtualizado);

            res.status(200).json({ mensagem: "Pedido atualizado com sucesso!" });

        } catch (error) {
            console.error("Erro ao atualizar pedido:", error);
            res.status(500).json({ erro: "Erro interno no servidor ao atualizar o pedido!" });
        }
    },

    deletarPedido: async (req, res) => {
        try {
            const { idPedido } = req.params;
           

            if (idPedido.length != 36) {
                return res.status(400).json({ erro: "id do pedido inválido" });
            }

            const pedido = await pedidoModels.buscarUm(idPedido);

            if (!pedido || pedido.length !== 1) {
                return res.status(404).json({ erro: "Pedido não encontrado!" });
            }

await pedidoModels.deletarPedido(idPedido);
res.status(200).json({ mensagem: "Peddo deletado com sucesso!!" });
        
        } catch (error) {
            console.error("Erro ao deletar pedido:", error);
            res.status(500).json({ erro: "Erro interno no servidor ao deletar o pedido!" });
        }
    }

}

module.exports = { pedidoController };