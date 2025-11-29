const testimonials = require("../models/testimonyModel")

//add testimony
exports.addTestimonyController = async (req,res)=>{
    console.log("Inside addTestimonyController");
    const{name,email,message} = req.body
    try{
        const newTestimony  = new testimonials({
            name,email,message
        }) 
        await newTestimony.save()
        res.status(200).json(newTestimony)
    }catch(err){
        res.status(500).json(err)
    }
    
}

//get all testimony
exports.getAllTestimonyController = async (req,res)=>{
    console.log("Inside getAllTestimonyController");
   
    try{
        const allTestimony  = await testimonials.find() 
        res.status(200).json(allTestimony)
    }catch(err){
        res.status(500).json(err)
    }
    
}

//feedback status update 
exports.updateStatusTestimonyController = async (req,res)=>{
    console.log("Inside updateStatusTestimonyController");
    // get feedback id from url parameter
    const {id} = req.params
    // get status of feedback from url query
    const status = req.query.status
    try{
        const existingFeedback  = await testimonials.findById({_id:id}) 
        existingFeedback.status = status
        await existingFeedback.save()
        res.status(200).json(existingFeedback)
    }catch(err){
        res.status(500).json(err)
    }
    
}

//get approved testimony
exports.getApprovedTestimonyController = async (req,res)=>{
    console.log("Inside getApprovedTestimonyController");
   
    try{
        const allTestimony  = await testimonials.find({status:"Approved"}) 
        res.status(200).json(allTestimony)
    }catch(err){
        res.status(500).json(err)
    }
    
}