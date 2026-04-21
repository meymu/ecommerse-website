const productController=require('../controller/product');
const router=require('express').Router();
router.post('/add',productController.addproduct);
router.get('/all',productController.getproducts);
router.get('/:id',productController.getproductbyid);
router.put('/:id',productController.updateproduct);
module.exports=router;