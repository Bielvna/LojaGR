
const { Connection } = require("tedious");
const { sql, getConnection } = require("../config/db");
const { Transaction } = require("tedious/lib/transaction");

const pedidoModels = {
  /**
   * Busca todos os pedidos com informações do cliente.
   */
  buscarTodos: async () => {
    try {
      const pool = await getConnection();
      const querySQL = `
        SELECT 
          PD.id AS idPedido,
          PD.cliente_id,
          CL.nome AS nomeCliente,
          PD.data_pedido,
          PD.tipo_entrega,
          PD.distancia_km,
          PD.peso_kg,
          PD.valor_km,
          PD.valor_kg
        FROM pedidos PD
        INNER JOIN clientes CL
        ON PD.cliente_id = CL.id
      `;
      const result = await pool.request().query(querySQL);
      return result.recordset;
    } catch (error) {
      console.error("Erro ao buscar pedidos:", error);
      throw error;
    }
  },

  /**
   * Busca um pedido específico pelo ID.
   */
  buscarUm: async (idPedido) => {
    try {
      const pool = await getConnection();
      const querySQL = "SELECT * FROM pedidos WHERE id = @idPedido";
      const result = await pool.request()
        .input("idPedido", sql.Int, idPedido)
        .query(querySQL);
      return result.recordset[0];
    } catch (error) {
      console.error("Erro ao buscar pedido:", error);
      throw error;
    }
  },

  /**
   * Insere um novo pedido.
   */
  inserirPedido: async (pedido) => {
    const { cliente_id, data_pedido, tipo_entrega, distancia_km, peso_kg, valor_km, valor_kg } = pedido;
    const pool = await getConnection();
    const transaction = new sql.Transaction(pool);

    try {
      await transaction.begin();

      const querySQL = `
        INSERT INTO pedidos (cliente_id, data_pedido, tipo_entrega, distancia_km, peso_kg, valor_km, valor_kg)
        OUTPUT INSERTED.id
        VALUES (@cliente_id, @data_pedido, @tipo_entrega, @distancia_km, @peso_kg, @valor_km, @valor_kg)
      `;

      const result = await transaction.request()
        .input("cliente_id", sql.Int, cliente_id)
        .input("data_pedido", sql.Date, data_pedido)
        .input("tipo_entrega", sql.VarChar, tipo_entrega)
        .input("distancia_km", sql.Decimal(10,2), distancia_km)
        .input("peso_kg", sql.Decimal(10,2), peso_kg)
        .input("valor_km", sql.Decimal(10,2), valor_km)
        .input("valor_kg", sql.Decimal(10,2), valor_kg)
        .query(querySQL);

      const idPedido = result.recordset[0].id;

      await transaction.commit();
      return idPedido;
    } catch (error) {
      await transaction.rollback();
      console.error("Erro ao inserir pedido:", error);
      throw error;
    }
  },

  /**
   * Atualiza um pedido existente.
   */
  atualizarPedido: async (idPedido, pedido) => {
    const { cliente_id, data_pedido, tipo_entrega, distancia_km, peso_kg, valor_km, valor_kg } = pedido;
    try {
      const pool = await getConnection();
      const querySQL = `
        UPDATE pedidos
        SET cliente_id = @cliente_id,
            data_pedido = @data_pedido,
            tipo_entrega = @tipo_entrega,
            distancia_km = @distancia_km,
            peso_kg = @peso_kg,
            valor_km = @valor_km,
            valor_kg = @valor_kg
        WHERE id = @idPedido
      `;
      await pool.request()
        .input("cliente_id", sql.Int, cliente_id)
        .input("data_pedido", sql.Date, data_pedido)
        .input("tipo_entrega", sql.VarChar, tipo_entrega)
        .input("distancia_km", sql.Decimal(10,2), distancia_km)
        .input("peso_kg", sql.Decimal(10,2), peso_kg)
        .input("valor_km", sql.Decimal(10,2), valor_km)
        .input("valor_kg", sql.Decimal(10,2), valor_kg)
        .input("idPedido", sql.Int, idPedido)
        .query(querySQL);
    } catch (error) {
      console.error("Erro ao atualizar pedido:", error);
      throw error;
    }
  },

  /**
   * Deleta um pedido e sua entrega associada.
   */
  deletarPedido: async (idPedido) => {
    const pool = await getConnection();
    const transaction = new sql.Transaction(pool);
    try {
      await transaction.begin();

      // Deletar entrega associada primeiro
      await transaction.request()
        .input("idPedido", sql.Int, idPedido)
        .query("DELETE FROM entregas WHERE pedido_id = @idPedido");

      // Deletar pedido
      await transaction.request()
        .input("idPedido", sql.Int, idPedido)
        .query("DELETE FROM pedidos WHERE id = @idPedido");

      await transaction.commit();
    } catch (error) {
      await transaction.rollback();
      console.error("Erro ao deletar pedido:", error);
      throw error;
    }
  }
};

module.exports = { pedidoModels };