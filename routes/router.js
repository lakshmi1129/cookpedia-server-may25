const express = require("express")
const recipeController = require("../controllers/recipeController")
const testimonyController = require("../controllers/testimonyController")
const userController = require("../controllers/userController")
const downloadRecipeController = require("../controllers/downloadRecipeController")
const saveRecipeController = require("../controllers/saveRecipeController")

const jwtMiddleware = require("../middlewares/jwtMiddleware")

const router = new express.Router()

// all-recipes
router.get('/all-recipes',recipeController.getAllRecipesController)

// add-testimony
router.post('/add-testimony',testimonyController.addTestimonyController)

// register
router.post('/register',userController.registerController)

// login
router.post('/login',userController.loginController)

// view single recipe
router.get('/recipe/:id/view', jwtMiddleware,recipeController.getARecipeController)

// related recipes
router.get('/related-recipes', jwtMiddleware,recipeController.relatedRecipeController)


// download recipes
router.post('/recipe/:id/download', jwtMiddleware,downloadRecipeController.addToDownloadRecipeController)

// save recipe
router.post('/recipe/:id/save', jwtMiddleware,saveRecipeController.addSaveRecipeController)


// get user saved recipe
router.get('/get-save-recipe', jwtMiddleware,saveRecipeController.getSaveRecipeController)


// delete user saved recipe
router.delete('/save-recipe/:id/remove', jwtMiddleware,saveRecipeController.deleteSaveRecipeController)


// get user download recipe
router.get('/user-download-recipe', jwtMiddleware,downloadRecipeController.getUserDownloadRecipeController)

// edit-user
router.post('/user/edit', jwtMiddleware,userController.editUserController)

// all- user-admin
router.get('/all-users', jwtMiddleware,userController.getAllUsersController)

// all- downloadlist-admin
router.get('/all-download', jwtMiddleware,downloadRecipeController.getAllDownloadRecipeController)


// get Testimony
router.get('/all-testimony', jwtMiddleware,testimonyController.getAllTestimonyController)


// update Testimony
router.get('/testimony/:id/update', jwtMiddleware,testimonyController.updateStatusTestimonyController)


// get approved Testimony
router.get('/all-approved-testimony',testimonyController.getApprovedTestimonyController)

// add recipe
router.post('/add-recipe', jwtMiddleware,recipeController.addRecipeController)

// update recipe
router.put('/recipe/:id/edit', jwtMiddleware,recipeController.updateRecipeController)


// delete recipe
router.delete('/recipe/:id/delete', jwtMiddleware,recipeController.deleteRecipeController)



module.exports = router