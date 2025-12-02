const sql = require("mssql");

const config = {
    user: 'GabrielViana_SQLLogin_2',
    password: 'gabigol10',
    server: 'rapidoSeguroLogisticaGR.mssql.somee.com',
    database: 'rapidoSeguroLogisticaGR',
    options: {
        encrypt: true,
        trustServerCertificate: true
    }
}

async function getConnection() {
    try {

        const pool = await sql.connect(config);
        return pool;

    } catch (error) {
        console.error('Conexão do SQL Server com erro:', error);
    }
}

module.exports = {sql, getConnection};