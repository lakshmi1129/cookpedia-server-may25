const downloadRecipes = require("../models/downloadModel")

// add to download recipes
exports.addToDownloadRecipeController = async(req,res)=>{
    console.log("inside addToDownloadRecipeController");
    const {id} = req.params
    const userId = req.userId
    const {name,image,cuisine} = req.body
    console.log(id,userId,name,image,cuisine);

    try{
        // check recipe already in download
        const existingRecipe = await downloadRecipes.findOne({recipeId:id})
        if(existingRecipe){
            // increment count or recipe by 1 - update
            existingRecipe.count +=1
            await existingRecipe.save()
            res.status(200).json(existingRecipe)
        }else{
            // add recipe to your downloads- insert
            const newRecipe = new downloadRecipes({
                recipeId:id,
                recipeName:name,
                recipeImage:image,
                recipeCuisine:cuisine,
                count:1,
                userId
            }) 
            await newRecipe.save()
            res.status(200).json(newRecipe)
        }
    }catch(err){
        res.status(500).json(err)
    }
    
    
}

// get user download recipes
exports.getUserDownloadRecipeController = async(req,res)=>{
    console.log("Inside getUserDownloadRecipeController");
    // get userId fron jwtMiddleware
    const userId = req.userId
    try{
        const allUserDownloads = await downloadRecipes.find({userId})
        res.status(200).json(allUserDownloads)
    }catch(err){
        res.status(401).json(err)
    }
    
}

// get all download recipes
exports.getAllDownloadRecipeController = async(req,res)=>{
    console.log("Inside getAllDownloadRecipeController");   
    try{
        const allDownloads = await downloadRecipes.find()
        res.status(200).json(allDownloads)
    }catch(err){
        res.status(401).json(err)
    }
    
}