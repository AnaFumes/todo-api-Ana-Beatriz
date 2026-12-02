const tarefaService = require("../services/tarefaService");

async function listar(req, res) {
    const tarefas = await tarefaService.listarTarefas(req.query);
    res.status(200).json(tarefas);
}

async function buscarPorId(req, res) {
    const tarefa = await tarefaService.buscarTarefaPorId(req.params.id);
    if (!tarefa) {
        res.status(404).json({ erro: "Tarefa nao encontrada" });
        return;
    }
    res.status(200).json(tarefa);
}

async function criar(req, res) {
    const erro = tarefaService.validarTarefa(req.body, true);
    if (erro) {
        res.status(400).json({ erro: erro });
        return;
    }

    try {
        const novaTarefa = await tarefaService.criarTarefa(req.body);
        res.status(201).json(novaTarefa);
    } catch (err) {
        if (err.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({ erro: "Categoria nao encontrada" });
        }
        throw err;
    }
}

async function atualizar(req, res) {
    const erro = tarefaService.validarTarefa(req.body, true);
    if (erro) {
        return res.status(400).json({ erro: erro });
    }

    try {
        const tarefaAtualizada = await tarefaService.atualizarTarefa(req.params.id, req.body);
        if (!tarefaAtualizada) {
            return res.status(404).json({ erro: "Tarefa nao encontrada" });
        }
        return res.status(200).json(tarefaAtualizada);
    } catch (err) {
        if (err.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({ erro: "Categoria nao encontrada" });
        }
        throw err;
    }
}

async function atualizarParcial(req, res) {
    const erro = tarefaService.validarTarefa(req.body, false);
    if (erro) {
        return res.status(400).json({ erro: erro });
    }

    try {
        const tarefa = await tarefaService.atualizarParcialTarefa(
        req.params.id,
         req.body,
        );
        if (!tarefa) {
            res.status(404).json({ erro: "Tarefa nao encontrada" });
            return;
        }
        res.status(200).json(tarefa);
    } catch (err) {
        if (err.code === "ER_NO_REFERENCED_ROW_2") {
            return res.status(400).json({ erro: "Categoria nao encontrada" });
        }
        throw err;
    }
}

async function deletar(req, res) {
    const apagou = await tarefaService.deletarTarefa(req.params.id);
    if (!apagou) {
        res.status(404).json({ erro: "Tarefa nao encontrada" });
        return;
    }
    res.status(204).send();
}

module.exports = { listar, buscarPorId, criar, atualizar, atualizarParcial, deletar };
