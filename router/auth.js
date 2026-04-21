
const authcontroller=require('../controller/auth');
const router=require('express').Router();
router.post('/register',authcontroller.createuser);
router.post('/login',authcontroller.loginuser);
module.exports=router;

