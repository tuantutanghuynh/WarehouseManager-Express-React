const mongoose = require('mongoose');

const goodsSchema = new mongoose.Schema({
    code: {type: String, required: true, unique: true},
    name: {type: String, required: true},
    unit: String,
    quantity: {type: Number, default: 0, min: 0},
    minStockLevel: {type: Number, default: 5, min: 0},
    type: {type: String, enum: ['raw', 'finished'], required: true},

    supplier: String,
    sellPrice: Number
}, {timestamps: true})

const Goods = mongoose.model('Goods', goodsSchema)
module.exports = Goods