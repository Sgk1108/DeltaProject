const Review = require("../models/reviews.js");
const Listing = require("../models/listing.js");

module.exports.createReview = async(req,res)=>{
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review)
    newReview.author = req.user._id
    listing.review.push(newReview._id)
     await newReview.save()
     await listing.save()
     req.flash("success","New review created!!");
     res.redirect(`/listings/${listing._id}`)
}

module.exports.destroyReview = async(req, res)=>{   // Deleting of reviews
    let {id,reviewId} = req.params;
     await Listing.findByIdAndUpdate(id, {$pull: {review: reviewId}})  //pull out the data of reviewID
     await Review.findByIdAndDelete(reviewId);
     req.flash("success","review deleted!!");
     res.redirect(`/listings/${id}`)
}