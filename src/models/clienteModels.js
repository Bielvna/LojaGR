const { sql, getConnection } = require("../config/db");

const clienteModels = {
  //------------------------------
  // BUSCAR TODOS OS CLIENTES
  //------------------------------
  buscarTodos: async () => {
    try {
      const pool = await getConnection();
      const sqlQuery = "SELECT * FROM Cliente";
      const result = await pool.request().query(sqlQuery);
      return result.recordset;
    } catch (error) {
      console.error("Erro ao buscar cliente:", error);
      throw new Error("Erro ao buscar cliente.");
    }
  },

  //------------------------------
  // BUSCAR CLIENTE POR CPF
  //------------------------------
  buscarPorCpf: async (cpfCliente) => {
    try {
      const pool = await getConnection();

      cpfCliente = String(cpfCliente || "").trim();
      if (!cpfCliente) return [];

      const querySQL = "SELECT * FROM Cliente WHERE cpfCliente = @cpfCliente";

      const result = await pool
        .request()
        .input("cpfCliente", sql.VarChar(14), cpfCliente)
        .query(querySQL);

      return result.recordset;
    } catch (error) {
      console.error("Erro ao buscar cliente por CPF:", error);
      throw new Error("Erro ao buscar cliente por CPF.");
    }
  },

  //------------------------------
  // BUSCAR UM CLIENTE POR ID
  //------------------------------
  buscarUm: async (idCliente) => {
    try {
      const pool = await getConnection();
      const querySQL = "SELECT * FROM Cliente WHERE idCliente = @idCliente";

      const result = await pool
        .request()
        .input("idCliente", sql.UniqueIdentifier, idCliente)
        .query(querySQL);

      return result.recordset;
    } catch (error) {
      console.error("Erro ao buscar cliente por ID:", error);
      throw new Error("Erro ao buscar cliente por ID.");
    }
  },

  //------------------------------
  // INSERIR CLIENTE
  //------------------------------
  inserirCliente: async (nomeCliente, cpfCliente, telefoneCliente, email, logradouro, numero, bairro, cidade, estado, cep) => {
    try {
      const pool = await getConnection();

      const querySQL = `
        INSERT INTO Cliente 
          (nomeCliente, cpfCliente, telefoneCliente, email, logradouro, numero, bairro, cidade, estado, cep)
        VALUES 
          (@nomeCliente, @cpfCliente, @telefoneCliente, @email, @logradouro, @numero, @bairro, @cidade, @estado, @cep)
      `;

      await pool
        .request()
        .input("nomeCliente", sql.VarChar(100), nomeCliente)
        .input("cpfCliente", sql.VarChar(14), cpfCliente)
        .input("telefoneCliente", sql.VarChar(20), telefoneCliente)
        .input("email", sql.VarChar(100), email)
        .input("logradouro", sql.VarChar(120), logradouro)
        .input("numero", sql.VarChar(10), numero)
        .input("bairro", sql.VarChar(50), bairro)
        .input("cidade", sql.VarChar(50), cidade)
        .input("estado", sql.Char(2), estado)
        .input("cep", sql.VarChar(10), cep)
        .query(querySQL);

      // Retorna o cliente recém-inserido
      const result = await pool
        .request()
        .input("cpfCliente", sql.VarChar(14), cpfCliente)
        .query("SELECT * FROM Cliente WHERE cpfCliente = @cpfCliente");

      return result.recordset[0];
    } catch (error) {
      console.error("Erro ao inserir cliente:", error);
      throw new Error("Erro ao inserir cliente.");
    }
  },

  //------------------------------
  // ATUALIZAR CLIENTE
  //------------------------------
  atualizarCliente: async (idCliente, nomeCliente, cpfCliente, telefoneCliente, email, logradouro, numero, bairro, cidade, estado, cep) => {
    try {
      const pool = await getConnection();

      const querySQL = `
        UPDATE Cliente
        SET nomeCliente = @nomeCliente,
            cpfCliente = @cpfCliente,
            telefoneCliente = @telefoneCliente,
            email = @email,
            logradouro = @logradouro,
            numero = @numero,
            bairro = @bairro,
            cidade = @cidade,
            estado = @estado,
            cep = @cep
        WHERE idCliente = @idCliente
      `;

      await pool
        .request()
        .input("idCliente", sql.UniqueIdentifier, idCliente)
        .input("nomeCliente", sql.VarChar(100), nomeCliente)
        .input("cpfCliente", sql.VarChar(14), cpfCliente)
        .input("telefoneCliente", sql.VarChar(20), telefoneCliente)
        .input("email", sql.VarChar(100), email)
        .input("logradouro", sql.VarChar(120), logradouro)
        .input("numero", sql.VarChar(10), numero)
        .input("bairro", sql.VarChar(50), bairro)
        .input("cidade", sql.VarChar(50), cidade)
        .input("estado", sql.Char(2), estado)
        .input("cep", sql.VarChar(10), cep)
        .query(querySQL);

    } catch (error) {
      console.error("Erro ao atualizar cliente:", error);
      throw new Error("Erro ao atualizar cliente.");
    }
  },

  //------------------------------
  // DELETAR CLIENTE
  //------------------------------
  deletarCliente: async (idCliente) => {
    try {
      const pool = await getConnection();
      const querySQL = "DELETE FROM Cliente WHERE idCliente = @idCliente";

      await pool
        .request()
        .input("idCliente", sql.UniqueIdentifier, idCliente)
        .query(querySQL);
    } catch (error) {
      console.error("Erro ao deletar cliente:", error);
      throw new Error("Erro ao deletar cliente.");
    }
  },
};

module.exports = clienteModels;
