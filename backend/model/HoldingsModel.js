const {model} = require("mongoose");

const {HoldingSchema }=require("../schemas/holdingsSchemas");

const HoldingsModel= new model("holding",HoldingSchema);

module.exports={HoldingsModel};