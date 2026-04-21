const DB=require('mysql2');
const mysql={
    host: "localhost",
    user:"root",
    password:"",
    database:"ecommerse",
    port:3307
}
const connection=DB.createConnection(mysql);
connection.connect((err)=>{
    if(err){    
        console.log("Error connecting to database",err);
    }else{
        console.log("Database connected successfully");
    }
})
module.exports=connection;