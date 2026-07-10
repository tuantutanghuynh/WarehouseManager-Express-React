const express = require('express');
const router = express.Router();
const Goods = require('../models/goods.model');
const { requireAuth, requireAdmin } = require('../middleware/auth');

router.use(requireAuth)

function calcStockValue(goods) {
    return goods.type === 'raw'
        ? goods.quantity * 1.2
        : goods.quantity * (goods.sellPrice || 0)
}

function toResponse(goods){
    return {...goods.toObject(), stockValue: calcStockValue(goods)}
}

//GET /api/goods/low-stock - MUST be declare before /:code
router.get('/low-stock', async (req, res, next) => {
    try{
        const list = await Goods.find({ $expr: { $lt: ['$quantity', '$minStockLevel']}})
        res.json(list.map(toResponse))
    } catch (err) {
        next(err)
    }
})


//GET /api/goods/stats/total-value - MUST be declare BEFORE /:code
router.get('/stats/total-value', async (req, res, next) => {
    try {
        const list = await Goods.find()
        const total = list.reduce((sum, g) => sum + calcStockValue(g), 0)
        res.json({ totalValue: total})
    } catch (err){
        next(err)
    }
})

//get /api/goods...
router.get('/', async (req, res, next) => {
    try{
        const { type, search, sort } = req.query

        const filter = {}
        if (type){
            filter.type = type
        }
        if (search){
            filter.$or = [
                { code: { $regex: search, $options: 'i'} },
                { name: { $regex: search, $options: 'i'} }
            ]
        }

        const sortOption = {
            quantity: { quantity: 1 },
            'quantity-desc': { quantity: -1 },
            name: { name: 1 }
        }[sort] || { code: 1 }

        const list = await Goods.find(filter).sort(sortOption)
        res.json(list.map(toResponse))
    } catch (err) {
        next(err)
    }
})

//get /api/goods/:code
router.get('/:code', async (req, res, next) => {
    try {
        const goods = await Goods.findOne({ code: req.params.code})
        if (!goods){
            return res.status(404).json({ msg: 'Goods code not found'})
        }
        res.json(toResponse(goods))
    } catch (err) {
        next(err)
    }
})

module.exports = router
