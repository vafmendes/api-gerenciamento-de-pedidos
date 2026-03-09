const User = require("../../models/User");
const { generateToken } = require("../../middleware/auth");

/**
 * LOGIN - Fazer login
 * POST /auth/login
 */
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validações
    if (!email || !password) {
      return res.status(400).json({
        error: "Por favor, forneça email e senha",
      });
    }

    // Verificar se usuário existe e obter senha
    const user = await User.findOne({ email }).select("+password");

    if (!user) {
      return res.status(401).json({
        error: "Email ou senha inválidos",
      });
    }

    // Verificar se usuário está ativo
    if (!user.isActive) {
      return res.status(401).json({
        error: "Usuário desativado",
      });
    }

    // Verificar senha
    const passwordMatch = await user.matchPassword(password);
    if (!passwordMatch) {
      return res.status(401).json({
        error: "Email ou senha inválidos",
      });
    }

    // Gerar token
    const token = generateToken(user);

    res.status(200).json({
      message: "Login realizado com sucesso",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Erro ao fazer login:", error);
    res.status(500).json({
      error: "Erro ao fazer login",
      details: error.message,
    });
  }
};

module.exports = login;
