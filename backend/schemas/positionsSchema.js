const {Schema}=require("express");

const PositionsSchemas=new Schema({
    product: String,
    name: String,
    qty: 2,
    avg: 316.27,
    price: 312.35,
    net: String,
    day: String,
    isLoss: Boolean,
});

module.exports={PositionsSchemas};