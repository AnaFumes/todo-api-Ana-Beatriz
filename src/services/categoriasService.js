// SERVICE: a logica de Categoria e o SQL que vai para o banco.
const { db } = require("../config/db");

async function listarCategorias() {
    const [linhas] = await db.query("SELECT * FROM categorias");
    return linhas;
}

async function buscarCategoriasPorId(id) {
    const [linhas] = await db.query("SELECT * FROM categorias WHERE id = ?", [id]);
    return linhas[0];
}

function validarCategorias(dados) {
    if (!dados || !dados.nome) return "O nome e obrigatorio";
    return null;
}

async function criarCategorias(dados) {
    const [resultado] = await db.query(
        "INSERT INTO categorias (nome) VALUES (?)",
        [dados.nome]
    );
    return await buscarCategoriasPorId(resultado.insertId);
}

async function deletarCategorias(id) {
    const [resultado] = await db.query("DELETE FROM categorias WHERE id = ?", [id]);
    return resultado.affectedRows > 0;
}

module.exports = { validarCategorias, listarCategorias, buscarCategoriasPorId, criarCategorias, deletarCategorias };