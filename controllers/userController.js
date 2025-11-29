const users = require("../models/userModel")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

// add user- register
exports.registerController = async(req,res)=>{
    console.log("inside registerController");
    const {username,email,password} = req.body
    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
            res.status(406).json("user Already Exist .. Plese Login...")
        }else{
            const encryptedPassword = await bcrypt.hash(password,10)
            const newUser = new users({
                username,email,password:encryptedPassword,profilePic:""
            })
            await newUser.save()
            res.status(200).json(newUser)
        }
    }catch(err){
        res.status(401).json(err)
    }

}

// login Controller
exports.loginController = async(req,res)=>{
    console.log("inside loginController");
    const {email,password} = req.body
    try{
        const existingUser = await users.findOne({email})
        if(existingUser){
            let isPasswordMatch = await bcrypt.compare(password,existingUser.password)
            if(isPasswordMatch || password==existingUser.password){
                const token = jwt.sign({userId:existingUser._id},process.env.JWTPASSWORD)
                res.status(200).json({user:existingUser,token})

            }else{
                res.status(404).json("Invalid Password....")
            }
           
        }else{
            res.status(404).json("Invalid Email, User Doesnot Exist.. Please Register....")
            
        }
    }catch(err){
        res.status(401).json(err)
    }

}

// edit user profile pic
exports.editUserController = async(req,res)=>{
    console.log("inside editUserController");
    const {profilePic} = req.body
    const userId = req.userId
    try{
        const existingUser = await users.findById({_id:userId})
        existingUser.profilePic = profilePic
        await existingUser.save()
        res.status(200).json(existingUser)
    }catch(err){
        res.status(401).json(err)
    }

}

// get all users
exports.getAllUsersController = async(req,res)=>{
    console.log("inside getAllUsersController");
    try{
        const allUsers = await users.find({"role":"User"})
        res.status(200).json(allUsers)
    }catch(err){
        res.status(500).json(err)
    }
    
}