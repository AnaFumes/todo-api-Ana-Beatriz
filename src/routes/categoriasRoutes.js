const express = require("express");
const categoriasController = require("../controllers/categoriasController");
const validarId = require("../middlewares/validarId");

const router = express.Router();

router.get("/", categoriasController.listar);
router.get("/:id", validarId, categoriasController.buscarPorId);
router.post("/", categoriasController.criar);
router.put("/:id", validarId, categoriasController.atualizar);
router.patch("/:id", validarId, categoriasController.atualizar);
router.delete("/:id", validarId, categoriasController.deletar);

module.exports = router;