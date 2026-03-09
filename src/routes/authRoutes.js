const express = require("express");
const router = express.Router();
const authController = require("../controllers/authController");
const { protect } = require("../middleware/auth");

/**
 * ROTAS PÚBLICAS (sem autenticação)
 */

// Registrar novo usuário
router.post("/register", authController.register);

// Fazer login
router.post("/login", authController.login);

/**
 * ROTAS PROTEGIDAS (requerem autenticação)
 */

// Obter perfil do usuário logado
router.get("/me", protect, authController.getProfile);

// Atualizar perfil
router.patch("/me", protect, authController.updateProfile);

// Alterar senha
router.post("/change-password", protect, authController.changePassword);

module.exports = router;
