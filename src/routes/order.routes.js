// src/routes/order.routes.js
const express = require("express");
const router = express.Router();
const orderController = require("../controllers/order.controller");

/**
 * @swagger
 * tags:
 *   name: Orders
 *   description: Endpoints para gerenciar pedidos
 */

/**
 * @swagger
 * /order:
 *   post:
 *     summary: Cria um novo pedido
 *     tags: [Orders]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               numeroPedido:
 *                 type: string
 *               cliente:
 *                 type: string
 *               itens:
 *                 type: array
 *                 items:
 *                   type: string
 *               total:
 *                 type: number
 *             example:
 *               numeroPedido: "12345"
 *               cliente: "Andressa"
 *               itens: ["Guitarra", "Amplificador"]
 *               total: 1500
 *     responses:
 *       201:
 *         description: Pedido criado com sucesso
 *       500:
 *         description: Erro no servidor
 */
router.post("/", orderController.createOrder);

/**
 * @swagger
 * /order/list:
 *   get:
 *     summary: Lista todos os pedidos
 *     tags: [Orders]
 *     responses:
 *       200:
 *         description: Lista de pedidos
 *       500:
 *         description: Erro no servidor
 */
router.get("/list", orderController.getOrders);

/**
 * @swagger
 * /order/{numeroPedido}:
 *   get:
 *     summary: Obtém um pedido pelo número
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: numeroPedido
 *         schema:
 *           type: string
 *         required: true
 *         description: Número do pedido
 *     responses:
 *       200:
 *         description: Pedido encontrado
 *       404:
 *         description: Pedido não encontrado
 *       500:
 *         description: Erro no servidor
 */
router.get("/:numeroPedido", orderController.getOrderById);

/**
 * @swagger
 * /order/{numeroPedido}:
 *   put:
 *     summary: Atualiza um pedido pelo número
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: numeroPedido
 *         schema:
 *           type: string
 *         required: true
 *         description: Número do pedido
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               cliente:
 *                 type: string
 *               itens:
 *                 type: array
 *                 items:
 *                   type: string
 *               total:
 *                 type: number
 *             example:
 *               cliente: "Andressa Silva"
 *               itens: ["Guitarra", "Microfone"]
 *               total: 1800
 *     responses:
 *       200:
 *         description: Pedido atualizado
 *       404:
 *         description: Pedido não encontrado
 *       500:
 *         description: Erro no servidor
 */
router.put("/:numeroPedido", orderController.updateOrder);

/**
 * @swagger
 * /order/{numeroPedido}:
 *   delete:
 *     summary: Deleta um pedido pelo número
 *     tags: [Orders]
 *     parameters:
 *       - in: path
 *         name: numeroPedido
 *         schema:
 *           type: string
 *         required: true
 *         description: Número do pedido
 *     responses:
 *       200:
 *         description: Pedido deletado com sucesso
 *       404:
 *         description: Pedido não encontrado
 *       500:
 *         description: Erro no servidor
 */
router.delete("/:numeroPedido", orderController.deleteOrder);

module.exports = router;