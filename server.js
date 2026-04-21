require('dotenv').config();
const express=require('express');
const cors=require('cors');
const db = require('./config/db');
const router=require('./router/auth');
const productrouter=require('./router/product');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '.env') }); 
const app=express();
const PORT=3000;
app.use(cors());
app.use(express.json()
    );
app.get('/',(req,res)=>{
    res.send("Welcome to the E-commerce API");
});
app.use('/api/auth',router);
app.use('/api/product',productrouter);
app.listen(PORT,()=>{
    console.log(db.connection);
    console.log("ENV FILE TEST:", process.env.JWT_SECRET);
});