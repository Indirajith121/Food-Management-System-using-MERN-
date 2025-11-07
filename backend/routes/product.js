const express=require('express');
const { getProducts ,getSingleProducts} = require('../controllers/productController');
const router=express.Router();
router.route('/productss').get(getProducts);
router.route('/productss/:id').get(getSingleProducts);
module.exports=router;