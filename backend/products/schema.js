import mongoose from "mongoose";


const schema = mongoose.Schema({
    name:{type:String},
    category:{type:String},
    price:{type:Number}
})

schema.index({price:1,category:1});

const model = mongoose.model("products",schema);

export default model;