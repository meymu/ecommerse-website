const DB=require('../config/db');

exports.addproduct=(req,res)=>{
const{name,description,price,image,stock}=req.body;
if(!name || !description || !price || !image || !stock){
    return res.status(400).json({message:"All fields are required"});

}
const mysql="INSERT INTO product (name,description,price,image,stock) VALUES(?,?,?,?,?)";
DB.query(mysql,[name,description,price,image,stock],(err,result)=>{
    if(err){    
        console.log("Error adding product",err);
        return res.status(500).json({message:"Internal server error"});
    }
    console.log("Product added successfully",result);
    res.status(201).json({message:"Product added successfully"});
})};
exports.getproducts=(req,res)=>{
    const mysql="SELECT * FROM product";
    DB.query(mysql,(err,result)=>{
        if(err){
            console.log("Error fetching products",err);
            return res.status(500).json({message:"Internal server error"});
        }
        res.status(200).json(result);
    })};
exports.getproductbyid=(req,res)=>{
    const {id}=req.params;  
    const mysql="SELECT * FROM product WHERE id=?";
    DB.query(mysql,[id],(err,result)=>{
        if(err){
            console.log("Error fetching product",err);
            return res.status(500).json({message:"Internal server error"});
        }
        if(result.length===0){
            return res.status(404).json({message:"Product not found"});
        }
        res.status(200).json(result[0]);
    })};
exports.updateproduct=(req,res)=>{
    const {id}=req.params;
    const{name,description,price,image,stock}=req.body;
    if(!name || !description || !price || !image || !stock){
        return res.status(400).json({message:"All fields are required"});   
    }
    const mysql="UPDATE product SET name=?,description=?,price=?,image=?,stock=? WHERE id=?";
    DB.query(mysql,[name,description,price,image,stock,id],(err,result)=>{
        if(err){
            console.log("Error updating product",err);
            return res.status(500).json({message:"Internal server error"});
        }
        if(result.affectedRows===0){
            return res.status(404).json({message:"Product not found"});
        }
        res.status(200).json({message:"Product updated successfully"});
    })

}