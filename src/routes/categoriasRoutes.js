const express = require("express");
const categoriasController = require("../controllers/categoriasController");
const validarId = require("../middlewares/validarId");

const router = express.Router();

router.get("/", categoriasController.listar);
router.get("/:id", validarId, categoriasController.buscarPorId);
router.post("/", categoriasController.criar);
router.delete("/:id", validarId, categoriasController.deletar);

module.exports = router;