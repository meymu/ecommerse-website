const DB=require('../config/db');
const bcrypt=require('bcryptjs');
const jwt=require('jsonwebtoken');
exports.createuser=(req,res)=>{
    const {name,email,password}=req.body;
    const hashedpasword=bcrypt.hashSync(password,8);
    if(!name || !email || !password){
        return res.status(400).json({message:"All fields are required"});
    }
    // res.status (201).json ({message:"user created sucessfully"});
    const mysql="INSERT INTO user (name,email,password) VALUES(?,?,?)";
DB.query(mysql,[name,email,hashedpasword],(err,result)=>{
    if(err){
        console.log("Error creating user",err);
        return res.status(500).json({message:"Internal server error"});
    }   
    console.log("User created successfully",result);
    res.status(201).json({message:"User created successfully"});

    
})};
exports.loginuser = (req, res) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "All fields are required" });
    }

    const mysql = "SELECT * FROM user WHERE email=?";

    // Run the query first
    DB.query(mysql, [email], (err, result) => {
        if (err) {
            console.log("Error logging in user", err);
            return res.status(500).json({ message: "Internal server error" });
        }

        // Check if user exists
        if (result.length === 0) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        const user = result[0];

        // Compare entered password with hashed password in DB
        const isPasswordValid = bcrypt.compareSync(password, user.password);

        if (!isPasswordValid) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Generate JWT token
        const token = jwt.sign(
            { id: user.id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        );

        res.status(200).json({ token });
    });
};