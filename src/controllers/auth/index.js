/**
 * Auth Controller - Arquivo Principal
 * Importa e exporta todas as operações de autenticação
 */

const register = require("./register");
const login = require("./login");
const getProfile = require("./getProfile");
const updateProfile = require("./updateProfile");
const changePassword = require("./changePassword");

module.exports = {
  // Autenticação Pública
  register,
  login,

  // Perfil Protegido
  getProfile,
  updateProfile,
  changePassword,
};
