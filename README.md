# Order Processing API

API para gerenciar pedidos, com autenticação JWT, usando Node.js, Express e MongoDB.

---

## Tecnologias utilizadas

- Node.js  
- Express  
- MongoDB + Mongoose  
- JWT (JSON Web Token)  
- Swagger para documentação da API  
- Cors  
- Dotenv para variáveis de ambiente  

---

## Estrutura do projeto

src/
├── controllers/
│ └── order.controller.js
├── database/
│ └── connection.js
├── middlewares/
│ └── auth.middleware.js
├── models/
│ └── order.model.js
├── routes/
│ ├── auth.routes.js
│ └── order.routes.js
├── services/
│ └── order.service.js
├── server.js
└── swagger.js

---

## Configuração

1. Clone o repositório:

```bash
git clone https://github.com/Munnizdev/Order-processing-api.git
cd Order-processing-api
```

2. Instale as dependências:

```bash
npm install
```

3. Configure seu arquivo .env:
```bash
MONGO_URI=<SUA_URI_DO_MONGODB>
JWT_SECRET=<SEU_SEGREDO_JWT>
PORT=3000
```
4. Inicie o servidor:

```bash
npm run dev
```

## Endpoints

 * Autenticação

POST /login
Login para gerar token JWT.

* Body:

{
  "username": "admin",
  "password": "1234"
}

* Response:

{
  "token": "SEU_TOKEN_JWT"
}

Pedidos (protegido por JWT)

## Inclua o token JWT no cabeçalho Authorization: Bearer SEU_TOKEN.

POST /order - Criar um novo pedido

GET /order/list - Listar todos os pedidos

GET /order/{numeroPedido} - Obter pedido por número

PUT /order/{numeroPedido} - Atualizar pedido

DELETE /order/{numeroPedido} - Deletar pedido

## Exemplo de corpo de pedido:
{
  "numeroPedido": "12345",
  "cliente": "Andressa",
  "itens": [
    "Guitarra",
    "Amplificador"
  ],
  "total": 1500
}


## Documentação Swagger

A documentação interativa da API está disponível localmente.
