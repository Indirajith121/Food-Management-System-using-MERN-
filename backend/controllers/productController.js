const productModel = require('../models/productModel');
const ProductModel=require('../models/productModel');
exports.getProducts=async(req,res,next)=>{
    const query=req.query.keyword?{name:{
        $regex:req.query.keyword,
        $options:'i'
    }}:{}
    const products=await ProductModel.find(query);
    res.json({
        success:true,
        products
    })
}

exports.getSingleProducts= async(req,res,next)=>{
    try{
        console.log(req.params.id,'ID')
        const product= await productModel.findById(req.params.id);
          res.json({
        success:true,
        product})
    }
    catch(error)
    {
      res.json({
        success:false,
        message:error.message
    })   
    }
}