// Mini Project - Pertemuan 13-14: Route Prodi (sudah lengkap)

const express = require("express");
const router = express.Router();
const prodiController = require("../controllers/prodiController");
const verifyToken = require("../middlewares/verifyToken");

router.get("/", prodiController.getAll);
router.post("/", verifyToken, prodiController.create);
router.put("/:id", verifyToken, prodiController.update);
router.delete("/:id", verifyToken, prodiController.remove);

module.exports = router;
