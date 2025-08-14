const express = require("express");
const router = express.Router({mergeParams: true});   // mergeParams: true ,ie.when we want to use parameteres  ie. "/:id"  from     app.use("/listings/:id/reviews",reviewsfile)]   in parent app.js
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const {reviewsSchema} = require("../schema.js");
const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");
const  {isLoggedIn,isOwner,validateReview, isreviewAuthor} = require("../middleware.js")
const reviewController = require("../controllers/reviews.js")

//  Post Reviews route                                
router.post("/",
    isLoggedIn,
    validateReview,
    wrapAsync(reviewController.createReview)
)         // [to insert reviews from show.ejs]

//DELETE ROUTE
router.delete("/:reviewId",
    isLoggedIn,
    isreviewAuthor,
    wrapAsync(reviewController.destroyReview)
)     // Deleting of reviews

module.exports = router;