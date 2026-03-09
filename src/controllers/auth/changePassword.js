const User = require("../../models/User");

/**
 * CHANGE PASSWORD - Alterar senha
 * POST /auth/change-password
 */
const changePassword = async (req, res) => {
  try {
    const { currentPassword, newPassword, passwordConfirm } = req.body;

    if (!currentPassword || !newPassword || !passwordConfirm) {
      return res.status(400).json({
        error: "Por favor, preencha todos os campos",
      });
    }

    if (newPassword !== passwordConfirm) {
      return res.status(400).json({
        error: "As senhas não coincidem",
      });
    }

    if (newPassword.length < 6) {
      return res.status(400).json({
        error: "A senha deve conter no mínimo 6 caracteres",
      });
    }

    // Obter usuário com a senha
    const user = await User.findById(req.user.id).select("+password");

    // Verificar senha atual
    const passwordMatch = await user.matchPassword(currentPassword);
    if (!passwordMatch) {
      return res.status(401).json({
        error: "Senha atual inválida",
      });
    }

    // Atualizar senha
    user.password = newPassword;
    await user.save();

    res.status(200).json({
      message: "Senha alterada com sucesso",
    });
  } catch (error) {
    console.error("Erro ao alterar senha:", error);
    res.status(500).json({
      error: "Erro ao alterar senha",
      details: error.message,
    });
  }
};

module.exports = changePassword;
