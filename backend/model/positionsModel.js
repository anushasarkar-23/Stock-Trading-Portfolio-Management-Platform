const {model} = require("mongoose");

const {PositionSchema}=require("../schemas/positionsSchema");

const positionsModel= new model("position",PositionSchema);

module.exports={positionsModel};