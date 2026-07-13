const {model} = require("mongoose");

const {positionSchema}=require("../schemas/positionsSchema");

const positionsModel= new model("holding",positionSchema);

module.exports={positionsModel};