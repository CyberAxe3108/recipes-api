const router = require("express").Router();
const {recipes, reviews, nextReviewId} = require("./recipes");

router.get("/:recipeId/reviews", (req,res, next) => {
    try{
    const recipeId = Number(req.params.recipeId);
    const recipe = recipes.find((r) => r.id === recipeId)
    if(!recipe) return res.sendStatus(404) 
        res.json(reviews.filter((r)=> r.recipeId === recipeId))
    }
    catch(error){next(error)}
})


router.post("/:recipeId/reviews", (req,res,next) => {
    try{
        const{reviewer, rating, comment} = req.body;
         const recipeId = Number(req.params.recipeId);
         const recipe = recipes.find((r) => r.id === recipeId);
         if(!recipe) return res.sendStatus(400)
         if(typeof rating !== "number" || rating < 1 || rating > 5)
            return res.sendStatus(404)

        const review = { id: nextReviewId++, recipeId, reviewer, rating, comment };
        reviews.push(review);
        res.status(201).json(review);
    }
    catch(error){next(error)}
})

router.delete("/:id", (req, res, next) => {
    try{
        const reviewId = Number(req.params.id)
        const review = reviews.findIndex((r) => r.id === reviewId)
        if(review < 0) return res.sendStatus(404)
        reviews.splice(review, 1)
    res.sendStatus(204)
    }catch(error){next(error)}
})

module.exports = router;