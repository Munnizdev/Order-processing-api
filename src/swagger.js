const swaggerUi = require("swagger-ui-express");

const swaggerDocument = {
  openapi: "3.0.0",
  info: {
    title: "API de Pedidos",
    version: "1.0.0",
    description: "API simples para gerenciar pedidos com Node.js, MongoDB e JWT"
  },
  servers: [
    {
      url: "http://localhost:3000"
    }
  ],
  paths: {
    "/order": {
      post: {
        summary: "Criar um novo pedido",
        security: [{ bearerAuth: [] }],
        requestBody: {
          required: true,
          content: {
            "application/json": {
              schema: {
                type: "object",
                properties: {
                  numeroPedido: { type: "string" },
                  valorTotal: { type: "number" },
                  dataCriacao: { type: "string" },
                  items: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        idItem: { type: "string" },
                        quantidadeItem: { type: "number" },
                        valorItem: { type: "number" }
                      }
                    }
                  }
                },
                required: ["numeroPedido", "valorTotal"]
              }
            }
          }
        },
        responses: { 201: { description: "Pedido criado com sucesso" } }
      }
    },
    "/order/list": {
      get: {
        summary: "Listar todos os pedidos",
        security: [{ bearerAuth: [] }],
        responses: { 200: { description: "Lista de pedidos" } }
      }
    }
    // Você pode adicionar os outros endpoints (GET/PUT/DELETE) da mesma forma
  },
  components: {
    securitySchemes: {
      bearerAuth: { type: "http", scheme: "bearer", bearerFormat: "JWT" }
    }
  }
};

function setupSwagger(app) {
  app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerDocument));
}

module.exports = setupSwagger;