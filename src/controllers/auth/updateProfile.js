const User = require("../../models/User");

/**
 * UPDATE PROFILE - Atualizar dados do perfil
 * PATCH /auth/me
 */
const updateProfile = async (req, res) => {
  try {
    const { name, email } = req.body;

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, email },
      { new: true, runValidators: true },
    );

    res.status(200).json({
      message: "Perfil atualizado com sucesso",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Erro ao atualizar perfil:", error);
    res.status(500).json({
      error: "Erro ao atualizar perfil",
      details: error.message,
    });
  }
};

module.exports = updateProfile;
