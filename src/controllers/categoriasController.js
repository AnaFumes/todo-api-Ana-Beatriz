const categoriasService = require("../services/categoriasService");

async function listar(req, res) {
    const categorias = await categoriasService.listarCategorias(req.query);
    res.status(200).json(categorias);
}

async function buscarPorId(req, res) {
    const categorias = await categoriasService.buscarCategoriasPorId(req.params.id);
    if (!categorias) {
        res.status(404).json({ erro: "Categoria nao encontrada" });
        return;
    }
    res.status(200).json(categorias);
}

async function criar(req, res) {
    const erro = categoriasService.validarCategorias(req.body, true);
    if (erro) {
        res.status(400).json({ erro: erro });
        return;
    }
    const novacategorias = await categoriasService.criarCategorias(req.body);
    res.status(201).json(novacategorias);
}

async function atualizar(req, res) {
    const erro = categoriasService.validarCategorias(req.body, true);
    if (erro) {
        return res.status(400).json({ erro });
    }
    const atualizada = await categoriasService.atualizarCategorias(
        req.params.id,
        req.body
    );
    if (!atualizada) {
        return res.status(404).json({ erro: "Categoria nao encontrada" });
    }
    res.status(200).json(atualizada);
}

async function deletar(req, res) {
    const apagou = await categoriasService.deletarCategorias(req.params.id);
    if (!apagou) {
        res.status(404).json({ erro: "Categoria nao encontrada" });
        return;
    }
    res.status(204).send();
}

module.exports = { listar, buscarPorId, criar, atualizar, deletar };
