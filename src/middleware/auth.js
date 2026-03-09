const jwt = require("jsonwebtoken");
const User = require("../models/User");

/**
 * Middleware para proteger rotas
 * Verifica se o token JWT é válido
 */
exports.protect = async (req, res, next) => {
  let token;

  // Extrair token do header
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  }

  // Validar se token existe
  if (!token) {
    return res.status(401).json({
      error: "Não autorizado. Por favor, faça login com um token JWT válido",
    });
  }

  try {
    // Verificar token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Adicionar usuário ao request
    req.user = decoded;
    next();
  } catch (error) {
    return res.status(401).json({
      error: "Token inválido ou expirado",
      details: error.message,
    });
  }
};

/**
 * Middleware para verificar role do usuário
 */
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        error:
          "Acesso negado. Você não tem permissão para acessar este recurso",
      });
    }
    next();
  };
};

/**
 * Gerar JWT Token
 */
exports.generateToken = (user) => {
  return jwt.sign(
    {
      id: user._id,
      email: user.email,
      role: user.role,
    },
    process.env.JWT_SECRET,
    {
      expiresIn: process.env.JWT_EXPIRE || "7d",
    },
  );
};
