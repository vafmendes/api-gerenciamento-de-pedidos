# API de Gerenciamento de Pedidos

API REST com **Autenticação JWT** para gerenciamento completo de pedidos utilizando Node.js, Express e MongoDB com Mongoose.

## 🔐 Novo: Autenticação JWT

A API agora possui **autenticação segura com JWT**. Todos os endpoints de pedidos são protegidos e requerem um token válido.

- ✅ Registro e login de usuários
- ✅ Tokens JWT com expiração (7 dias)
- ✅ Senhas criptografadas com bcryptjs
- ✅ Endpoints protegidos com middleware

**Para começar rapidamente, leia: [AUTENTICACAO_RESUMO.md](AUTENTICACAO_RESUMO.md)**

## 📋 Requisitos

- Node.js (v14 ou superior)
- MongoDB (local) **OU** MongoDB Atlas (nuvem - recomendado)
- npm ou yarn

## 🚀 Instalação Rápida

### 1. Clonar/Navegar até o projeto

```bash
cd api-gerenciamento-de-pedidos
```

### 2. Instalar dependências

```bash
npm install
```

### 3. Configurar MongoDB (Escolha uma opção)

#### Opção A: MongoDB Local

```bash
# Instale MongoDB Community
# Windows: https://docs.mongodb.com/manual/tutorial/install-mongodb-on-windows/

# Inicie o MongoDB
mongod
```

#### Opção B: MongoDB Atlas (Nuvem - Recomendado) 🌐

1. Acesse [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Crie uma conta gratuita
3. Crie um cluster M0 (gratuito com 512MB)
4. Siga o guia: [MONGODB_ATLAS_SETUP.md](MONGODB_ATLAS_SETUP.md)

### 4. Configurar Variáveis de Ambiente

Crie arquivo `.env` na raiz:

```bash
# Porta
PORT=3000

# MongoDB - Escolha uma:
# Local
MONGODB_URI=mongodb://localhost:27017/orders_db

# OU Atlas (após seguir MONGODB_ATLAS_SETUP.md)
MONGODB_URI=mongodb+srv://usuario:senha@cluster.mongodb.net/orders_db?retryWrites=true&w=majority

# JWT
JWT_SECRET=sua_chave_secreta_complexa_aqui
JWT_EXPIRE=7d

# Ambiente
NODE_ENV=development
```

### 5. Gerar JWT Secret Segura (Windows)

```bash
# Execute o script PowerShell
.\generate-jwt-secret.ps1

# Copie a saída para JWT_SECRET no .env
```

### 6. Inicie o servidor

```bash
# Desenvolvimento (com hot-reload)
npm run dev

# Ou Produção
npm start
```

Acesse: **http://localhost:3000**

Você deverá ver:

```
✅ Conectado ao MongoDB
🚀 Servidor rodando na porta 3000
```

## 🔐 Autenticação (Novo!)

Todos os endpoints de pedidos agora requerem autenticação JWT.

### Passo 1: Registrar Novo Usuário

**POST** `http://localhost:3000/auth/register`

```json
{
  "name": "João Silva",
  "email": "joao@example.com",
  "password": "senha123",
  "passwordConfirm": "senha123"
}
```

**Response:**

```json
{
  "message": "Usuário registrado com sucesso",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "507f1f77bcf86cd799439011",
    "name": "João Silva",
    "email": "joao@example.com",
    "role": "user"
  }
}
```

### Passo 2: Fazer Login

**POST** `http://localhost:3000/auth/login`

```json
{
  "email": "joao@example.com",
  "password": "senha123"
}
```

### Passo 3: Usar Token nos Endpoints de Pedidos

Copie o token e adicione em todas as requisições de pedidos no header **Authorization**:

```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

**Exemplo com cURL:**

```bash
curl -X POST http://localhost:3000/order \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." \
  -H "Content-Type: application/json" \
  -d '{
    "numeroPedido": "v10089015vdb-01",
    "valorTotal": 10000,
    "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
    "items": [
      {
        "idItem": "2434",
        "quantidadeItem": 1,
        "valorItem": 1000
      }
    ]
  }'
```

### Endpoints de Autenticação

| Método | URL                     | Descrição                    |
| ------ | ----------------------- | ---------------------------- |
| POST   | `/auth/register`        | Registrar novo usuário       |
| POST   | `/auth/login`           | Fazer login                  |
| GET    | `/auth/me`              | Obter perfil (protegido)     |
| PATCH  | `/auth/me`              | Atualizar perfil (protegido) |
| POST   | `/auth/change-password` | Alterar senha (protegido)    |

## 📚 Endpoints de Pedidos

⚠️ **Todos requerem header: `Authorization: Bearer <seu_token>`**

### 1️⃣ Criar Novo Pedido (OBRIGATÓRIO)

**POST** `http://localhost:3000/order`

**Headers:**

```
Authorization: Bearer <seu_token>
Content-Type: application/json
```

**Request Body:**

```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

**Response (201 Created):**

```json
{
  "message": "Pedido criado com sucesso",
  "data": {
    "_id": "64d5e1c2f1a2b3c4d5e6f7g8",
    "orderId": "v10089015vdb",
    "value": 10000,
    "creationDate": "2023-07-19T12:24:11.529Z",
    "items": [
      {
        "_id": "64d5e1c2f1a2b3c4d5e6f7g9",
        "productId": 2434,
        "quantity": 1,
        "price": 1000
      }
    ],
    "__v": 0
  }
}
```

### 2️⃣ Obter Pedido por ID (OBRIGATÓRIO)

**GET** `http://localhost:3000/order/v10089016vdb`

**Response (200 OK):**

```json
{
  "message": "Pedido recuperado com sucesso",
  "data": {
    "_id": "64d5e1c2f1a2b3c4d5e6f7g8",
    "orderId": "v10089016vdb",
    "value": 10000,
    "creationDate": "2023-07-19T12:24:11.529Z",
    "items": [
      {
        "_id": "64d5e1c2f1a2b3c4d5e6f7g9",
        "productId": 2434,
        "quantity": 1,
        "price": 1000
      }
    ],
    "__v": 0
  }
}
```

### 3️⃣ Listar Todos os Pedidos (OPCIONAL)

**GET** `http://localhost:3000/order/list`

**Query Parameters (Opcionais):**

- `page` - Número da página (padrão: 1)
- `limit` - Itens por página (padrão: 10)

**Response (200 OK):**

```json
{
  "message": "Pedidos listados com sucesso",
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "totalPages": 3
  },
  "data": [
    {
      "_id": "64d5e1c2f1a2b3c4d5e6f7g8",
      "orderId": "v10089016vdb",
      "value": 10000,
      "creationDate": "2023-07-19T12:24:11.529Z",
      "items": [
        {
          "_id": "64d5e1c2f1a2b3c4d5e6f7g9",
          "productId": 2434,
          "quantity": 1,
          "price": 1000
        }
      ],
      "__v": 0
    }
  ]
}
```

### 4️⃣ Atualizar Pedido (OPCIONAL)

**PATCH** `http://localhost:3000/order/v10089016vdb`

**Request Body:**

```json
{
  "value": 15000,
  "items": [
    {
      "productId": 2434,
      "quantity": 2,
      "price": 7500
    }
  ]
}
```

**Response (200 OK):**

```json
{
  "message": "Pedido atualizado com sucesso",
  "data": {
    "_id": "64d5e1c2f1a2b3c4d5e6f7g8",
    "orderId": "v10089016vdb",
    "value": 15000,
    "creationDate": "2023-07-19T12:24:11.529Z",
    "items": [
      {
        "_id": "64d5e1c2f1a2b3c4d5e6f7g9",
        "productId": 2434,
        "quantity": 2,
        "price": 7500
      }
    ],
    "__v": 1
  }
}
```

### 5️⃣ Deletar Pedido (OPCIONAL)

**DELETE** `http://localhost:3000/order/v10089016vdb`

**Response (200 OK):**

```json
{
  "message": "Pedido deletado com sucesso",
  "data": {
    "orderId": "v10089016vdb",
    "message": "Pedido v10089016vdb foi removido do banco de dados"
  }
}
```

## 🏗️ Estrutura do Projeto

```
api-gerenciamento-de-pedidos/
├── src/
│   ├── controllers/
│   │   └── orderController.js      # Lógica dos endpoints
│   ├── models/
│   │   └── Order.js                # Schema do Mongoose
│   ├── routes/
│   │   └── orderRoutes.js          # Definição das rotas
│   └── utils/
│       └── orderTransformer.js     # Transformação de dados
├── server.js                        # Arquivo principal
├── .env                             # Variáveis de ambiente
├── package.json                     # Dependências
└── README.md                        # Este arquivo
```

## 🔄 Transformação de Dados

A API faz o mapping automático dos dados:

**Entrada (Request):**

```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
  "items": [
    {
      "idItem": "2434",
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

**Armazenamento no MongoDB:**

```json
{
  "_id": "ObjectId...",
  "orderId": "v10089015vdb",
  "value": 10000,
  "creationDate": "2023-07-19T12:24:11.529Z",
  "items": [
    {
      "_id": "ObjectId...",
      "productId": 2434,
      "quantity": 1,
      "price": 1000
    }
  ],
  "__v": 0
}
```

## 🧪 Testando a API

### Com cURL

```bash
# Criar pedido
curl -X POST http://localhost:3000/order \
  -H "Content-Type: application/json" \
  -d '{
    "numeroPedido": "v10089015vdb-01",
    "valorTotal": 10000,
    "dataCriacao": "2023-07-19T12:24:11.5299601+00:00",
    "items": [
      {
        "idItem": "2434",
        "quantidadeItem": 1,
        "valorItem": 1000
      }
    ]
  }'

# Obter pedido
curl http://localhost:3000/order/v10089015vdb

# Listar todos os pedidos
curl http://localhost:3000/order/list

# Listar com paginação
curl http://localhost:3000/order/list?page=1&limit=5

# Atualizar pedido
curl -X PATCH http://localhost:3000/order/v10089015vdb \
  -H "Content-Type: application/json" \
  -d '{
    "value": 15000
  }'

# Deletar pedido
curl -X DELETE http://localhost:3000/order/v10089015vdb

# Health check
curl http://localhost:3000/health
```

### Com Postman

1. Importe as requisições acima no Postman
2. Configure as variáveis de ambiente
3. Execute as requisições conforme necessário

## ⚠️ Tratamento de Erros

A API retorna erros padronizados:

**400 Bad Request:**

```json
{
  "error": "Dados incompletos. Campos obrigatórios: numeroPedido, valorTotal, dataCriacao, items"
}
```

**404 Not Found:**

```json
{
  "error": "Pedido não encontrado"
}
```

**409 Conflict:**

```json
{
  "error": "Pedido já existe"
}
```

**500 Internal Server Error:**

```json
{
  "error": "Erro ao criar pedido",
  "details": "mensagem de erro específica"
}
```

## 📝 Observações Importantes

- O `orderId` é extraído do `numeroPedido` removendo o sufixo (ex: "v10089015vdb-01" → "v10089015vdb")
- A data é convertida para formato ISO (UTC)
- O `idItem` é convertido para número inteiro `productId`
- Cada pedido tem um `_id` único gerado pelo MongoDB
- O campo `__v` controla a versão do documento
- A rota `/order/list` deve vir antes de `/:orderId` para evitar conflitos

## 🔐 Segurança (Recomendações Futuras)

- Adicionar autenticação/autorização
- Validação mais rigorosa de inputs
- Rate limiting
- Logging detalhado
- HTTPS em produção
- Sanitização de dados
- Tests automatizados

## 📞 Suporte

Para mais informações sobre Express, Mongoose e MongoDB, consulte:

- [Express Docs](https://expressjs.com/)
- [Mongoose Docs](https://mongoosejs.com/)
- [MongoDB Docs](https://docs.mongodb.com/)
