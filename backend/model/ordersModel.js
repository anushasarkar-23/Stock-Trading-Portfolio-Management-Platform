const {model} = require("mongoose");

const {OrdersSchema}=require("../schemas/ordersSchemas");

const ordersModel= new model("order",OrdersSchema);

module.exports={ordersModel};