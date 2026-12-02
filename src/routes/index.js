const express = require("express");
const router = express.Router();

const categoriasRoutes = require("./categoriasRoutes");
const tarefaRoutes = require("./tarefaRoutes");

router.use("/categorias", categoriasRoutes);
router.use("/tarefas", tarefaRoutes);

module.exports = router;
