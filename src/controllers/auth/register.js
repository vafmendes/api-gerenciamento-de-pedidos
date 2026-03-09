const User = require("../../models/User");
const { generateToken } = require("../../middleware/auth");

/**
 * REGISTER - Registrar novo usuário
 * POST /auth/register
 */
const register = async (req, res) => {
  try {
    const { name, email, password, passwordConfirm } = req.body;

    // Validações
    if (!name || !email || !password || !passwordConfirm) {
      return res.status(400).json({
        error: "Por favor, preencha todos os campos obrigatórios",
      });
    }

    if (password !== passwordConfirm) {
      return res.status(400).json({
        error: "As senhas não coincidem",
      });
    }

    // Verificar se usuário já existe
    const userExists = await User.findOne({ email });
    if (userExists) {
      return res.status(409).json({
        error: "Email já registrado",
      });
    }

    // Criar usuário
    const user = await User.create({
      name,
      email,
      password,
    });

    // Gerar token
    const token = generateToken(user);

    res.status(201).json({
      message: "Usuário registrado com sucesso",
      token,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Erro ao registrar usuário:", error);
    res.status(500).json({
      error: "Erro ao registrar usuário",
      details: error.message,
    });
  }
};

module.exports = register;
