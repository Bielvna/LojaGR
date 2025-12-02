const clienteModels = require("../models/clienteModels");

const clienteController = {
  //----------------------
  // LISTAR TODOS OS CLIENTES
  // GET /clientess
  //----------------------
  listarClientes: async (req, res) => {
    try {
      const cliente = await clienteModels.buscarTodos();

      if (!cliente || cliente.length === 0) {
        return res.status(404).json({ message: "Nenhum cliente encontrado." });
      }

      res.status(200).json(cliente);
    } catch (error) {
      console.error("Erro ao listar clientes:", error);
      res.status(500).json({ message: "Erro no servidor ao buscar clientes." });
    }
  },

  //----------------------
  // CRIAR UM CLIENTE NOVO
  // POST /clientes
  //----------------------
  criarCliente: async (req, res) => {
    try {
      const { nomeCliente, cpfCliente, telefoneCliente, email, logradouro, numero, bairro, cidade, estado, cep } = req.body;

      if (!nomeCliente || !cpfCliente || !telefoneCliente || !email || !logradouro || !numero || !bairro || !cidade || !estado || !cep) {
        return res.status(400).json({
          message: "Dados obrigatórios do cliente não preenchidos!",
        });
      }

      // Verifica se já existe um cliente com o mesmo CPF
      const clienteExistente = await clienteModels.buscarPorCpf(cpfCliente);
      if (clienteExistente.length > 0) {
        return res.status(409).json({ message: "CPF já cadastrado para outro cliente." });
      }

      // Insere o novo cliente
      await clienteModels.inserirCliente(nomeCliente, cpfCliente, telefoneCliente, email, logradouro, numero, bairro, cidade, estado, cep);

      res.status(201).json({
        message: "Cliente cadastrado com sucesso!",
        cliente: { nomeCliente, cpfCliente, telefoneCliente, email, logradouro, numero, bairro, cidade, estado, cep }
      });
    } catch (error) {
      console.error("Erro ao cadastrar cliente:", error);
      res.status(500).json({ message: "Erro no servidor ao cadastrar cliente." });
    }
  },

  //----------------------
  // ATUALIZAR UM CLIENTE
  // PUT /clientes/:idCliente
  //----------------------
  atualizarCliente: async (req, res) => {
    try {
      const { idCliente } = req.params;
      const { nomeCliente, cpfCliente, telefoneCliente, email, logradouro, numero, bairro, cidade, estado, cep } = req.body;

      if (!idCliente) {
        return res.status(400).json({ erro: "ID do cliente é obrigatório!" });
      }

      const cliente = await clienteModels.buscarUm(idCliente);

      if (!cliente || cliente.length === 0) {
        return res.status(404).json({ erro: "Cliente não encontrado!" });
      }

      const clienteAtual = cliente[0];

      const nomeAtualizado = nomeCliente ?? clienteAtual.nomeCliente;
      const cpfAtualizado = cpfCliente ?? clienteAtual.cpfCliente;
      const telefoneAtualizado = telefoneCliente ?? clienteAtual.telefoneCliente;
      const emailAtualizado = email ?? clienteAtual.email;
      const logradouroAtualizado = logradouro ?? clienteAtual.logradouro;
      const numeroAtualizado = numero ?? clienteAtual.numero;
      const bairroAtualizado = bairro ?? clienteAtual.bairro;
      const cidadeAtualizado = cidade ?? clienteAtual.cidade;
      const estadoAtualizado = estado ?? clienteAtual.estado;
      const cepAtualizado = cep ?? clienteAtual.cep;

      await clienteModels.atualizarCliente(
        idCliente,
        nomeAtualizado,
        cpfAtualizado,
        telefoneAtualizado,
        emailAtualizado,
        logradouroAtualizado,
        numeroAtualizado,
        bairroAtualizado,
        cidadeAtualizado,
        estadoAtualizado,
        cepAtualizado
      );

      res.status(200).json({
        message: "Cliente atualizado com sucesso!",
        cliente: {
          idCliente,
          nomeCliente: nomeAtualizado,
          cpfCliente: cpfAtualizado,
          telefoneCliente: telefoneAtualizado,
          email: emailAtualizado,
          logradouro: logradouroAtualizado,
          numero: numeroAtualizado,
          bairro: bairroAtualizado,
          cidade: cidadeAtualizado,
          estado: estadoAtualizado,
          cep: cepAtualizado
        },
      });
    } catch (error) {
      console.error("Erro ao atualizar cliente:", error);
      res.status(500).json({ erro: "Erro no servidor ao atualizar cliente." });
    }
  },

  //----------------------
  // DELETAR UM CLIENTE
  // DELETE /clientes/:idCliente
  //----------------------
  deletarCliente: async (req, res) => {
    try {
      const { idCliente } = req.params;

      if (!idCliente) {
        return res.status(400).json({ erro: "ID do cliente é obrigatório!" });
      }

      const cliente = await clienteModels.buscarUm(idCliente);

      if (!cliente || cliente.length === 0) {
        return res.status(404).json({ erro: "Cliente não encontrado!" });
      }

      await clienteModels.deletarCliente(idCliente);

      res.status(200).json({ message: "Cliente deletado com sucesso!" });
    } catch (error) {
      console.error("Erro ao deletar cliente:", error);
      res.status(500).json({ erro: "Erro no servidor ao deletar cliente." });
    }
  },
};

module.exports = { clienteController };
