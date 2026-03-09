const User = require("../../models/User");

/**
 * GET PROFILE - Obter perfil do usuário logado
 * GET /auth/me
 */
const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);

    res.status(200).json({
      message: "Perfil recuperado com sucesso",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        isActive: user.isActive,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    console.error("Erro ao obter perfil:", error);
    res.status(500).json({
      error: "Erro ao obter perfil",
      details: error.message,
    });
  }
};

module.exports = getProfile;
