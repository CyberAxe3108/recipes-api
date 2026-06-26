const express = require("express")

const recipeRouter = require("express").Router();
let recipes = [
  { id: 1, title: "Spaghetti Carbonara", cuisine: "Italian", minutes: 25, servings: 4, vegetarian: false },
  { id: 2, title: "Chana Masala", cuisine: "Indian", minutes: 35, servings: 4, vegetarian: true },
  { id: 3, title: "Fish Tacos", cuisine: "Mexican", minutes: 20, servings: 3, vegetarian: false },
  { id: 4, title: "Margherita Pizza", cuisine: "Italian", minutes: 40, servings: 2, vegetarian: true },
  { id: 5, title: "Pad Thai", cuisine: "Thai", minutes: 30, servings: 2, vegetarian: false },
];

let nextId = 6;

let reviews = [
  { id: 1, recipeId: 1, reviewer: "Sam", rating: 5, comment: "Restaurant quality." },
  { id: 2, recipeId: 1, reviewer: "Priya", rating: 4, comment: "Good but a little salty." },
  { id: 3, recipeId: 2, reviewer: "Alex", rating: 5, comment: "My new go-to." },
];

let nextReviewId = 4;

 function Validate(req, res, next){
    const {title, cuisine} = req.body
    if(!title || !cuisine){
        return res.sendStatus(400)
    }

    next()
 }


recipeRouter.get("/", (req, res, next) => {try{res.json(recipes)}catch(error){ next(error)}})

recipeRouter.get("/:id", (req, res, next) => {
    try{
    const recipe = recipes.find((r) => r.Id === Number(req.params.id)) 
    if(!recipe) return res.sendStatus(404)
        res.json(recipe)
}
catch(error){
    next(error)
}
})


recipeRouter.post("/", Validate, (req, res, next) => {
    try{
  const { title, cuisine, minutes, servings, vegetarian } = req.body;
  const recipe = { id: nextId++, title, cuisine, minutes, servings, vegetarian: vegetarian ?? false };
  recipes.push(recipe);
  res.status(201).json(recipe);}
  catch(error){
    next(error)
}
});

recipeRouter.patch("/:id", (req, res, next) => {
    try{
  const recipe = recipes.find(r => r.Id === Number(req.params.id));
  if (!recipe) return res.sendStatus(404);
  Object.assign(recipe, req.body);
  res.json(recipe);
    }catch(error){
        next(error)
    }
});

recipeRouter.delete("/:id", (req, res, next) => {
    try{
  const index = recipes.findIndex(r => r.Id === Number(req.params.id));
  if (index === -1) return res.sendStatus(404);
  recipes.splice(index, 1);
  res.sendStatus(204);
    }catch(error){
        next(error)
    }
});

module.exports = {router: recipeRouter, recipes, reviews, nextReviewId}
