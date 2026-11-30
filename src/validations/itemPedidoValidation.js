const Joi = require ("joi")

const itemPedidoSchema = Joi.object({
    pedidoId: Joi.number().required(),
    produtoId: Joi.number().required(),
    quantidade: Joi.number().integer().min(1).required(),
    precoUnitario: Joi.number().required()
})

module.exports = itemPedidoSchema