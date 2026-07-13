const {model} = require("mongoose");

const {orderSchema}=require("../schemas/ordersSchemas");

const ordersModel= new model("order",orderSchema);

module.exports={ordersModel};