const mongoose = require('mongoose')

const productSchema = mongoose.Schema({
    productName : String,
    brandName : String,
    category : String,
    ProductImage : [],
    Description : String,
    price : Number,
    sellingprice : Number,
    SoldBy : String,
},{
    timestamps : true
})


const productModel = mongoose.model("product",productSchema)

module.exports = productModel
