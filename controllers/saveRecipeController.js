const saveRecipes = require("../models/saveRecipeModel")

// add to save recipe
exports.addSaveRecipeController = async(req,res)=>{
    console.log("inside addSaveRecipeController");
    const {id}= req.params
    const userId = req.userId
    const {name,image}= req.body
    try{
        const existingRecipe = await saveRecipes.findOne({recipeId:id,userId})
        if(existingRecipe){
            res.status(406).json("Already Saved Recipe.. Please add Another!!!")
        }else{
            const newRecipe = new saveRecipes({
                recipeId:id,
                name,
                image,
                userId
            })
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
    }catch(err){
        res.status(500).json(err)
    }
    
}


// get saved recipe
exports.getSaveRecipeController = async(req,res)=>{
    console.log("inside getSaveRecipeController");
    console.log(req);
    
    const userId = req.userId
    try{
        const userRecipeCollection = await saveRecipes.find({userId})
        res.status(200).json(userRecipeCollection)
        
    }catch(err){
        res.status(500).json(err)
    }
    
}

// delete saved recipe
exports.deleteSaveRecipeController = async(req,res)=>{
    console.log("inside deleteSaveRecipeController");
    
    const {id} = req.params
    try{
        const removeSaveRecipe = await saveRecipes.findByIdAndDelete({_id:id})
        res.status(200).json(removeSaveRecipe)
        
    }catch(err){
        res.status(500).json(err)
    }
    
}