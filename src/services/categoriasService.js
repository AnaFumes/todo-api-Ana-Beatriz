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
    const [resultado] = await db.query("INSERT INTO categorias (nome) VALUES (?)",
        [dados.nome]
    );
    return await buscarCategoriasPorId(resultado.insertId);
}

async function atualizar(req, res, next) {
  try {
    const erro = categoriaService.validarCategoria(req.body);
    if (erro) {
      return res.status(400).json({ erro });
    }
    const atualizada = await categoriaService.atualizarCategoria(
      req.params.id,
      req.body
    );
    if (!atualizada) {
      return res.status(404).json({ erro: "Categoria nao encontrada" });
    }
    res.status(200).json(atualizada);
  } catch (err) {
    next(err);
  }
}

async function deletarCategorias(id) {
    const [resultado] = await db.query("DELETE FROM categorias WHERE id = ?", [id]);
    return resultado.affectedRows > 0;
}

async function atualizarCategorias(id, dados) {
    const [resultado] = await db.query(
        "UPDATE categorias SET nome = ? WHERE id = ?",
        [dados.nome, id]
    );
    if (resultado.affectedRows === 0) return null;
    return await buscarCategoriasPorId(id);
}


module.exports = { validarCategorias, listarCategorias, buscarCategoriasPorId, criarCategorias, atualizar, deletarCategorias, atualizarCategorias };