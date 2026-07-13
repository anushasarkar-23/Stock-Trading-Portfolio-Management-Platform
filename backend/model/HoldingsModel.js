const {model} = require("mongoose");

const {holdingSchema}=require("../schemas/holdingsSchemas");

const HoldingsModel= new model("holding",holdingSchema);

module.exports={HoldingsModel};