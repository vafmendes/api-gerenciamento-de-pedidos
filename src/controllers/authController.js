/**
 * Auth Controller - Centraliza todas as operações de autenticação
 *
 *
 * Estrutura:
 * - register.js       ← Registrar usuário (POST /auth/register)
 * - login.js          ← Fazer login (POST /auth/login)
 * - getProfile.js     ← Obter perfil (GET /auth/me)
 * - updateProfile.js  ← Atualizar perfil (PATCH /auth/me)
 * - changePassword.js ← Alterar senha (POST /auth/change-password)
 */

// Importar todas as operações de autenticação do diretório auth
const authOperations = require("./auth");

// Exportar todas as funções
module.exports = {
  // Autenticação Pública
  register: authOperations.register,
  login: authOperations.login,

  // Perfil Protegido
  getProfile: authOperations.getProfile,
  updateProfile: authOperations.updateProfile,
  changePassword: authOperations.changePassword,
};
