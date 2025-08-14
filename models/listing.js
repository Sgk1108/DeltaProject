let mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Review = require("./reviews.js");
const { string, required } = require("joi");

const listingSchema = new Schema({       //DefineSchema
    title:{
       type: String,
       required :true,
    },
    description : String ,
    image :{
            url: String,
            filename:String,
         },
    price: Number,
    location :String,
    country: String, 
    review: [
      {
         type : Schema.Types.ObjectId,
         ref: "Review"
      }
    ],
    owner:{
      type:Schema.Types.ObjectId,
      ref :"User",
    },
    geometry:{
         type: {
         type: String, // Don't do `{ location: { type: String } }`
         enum: ['Point'], // 'location.type' must be 'Point'        
         required: true
      },
      coordinates: {
         type: [Number],      
         required: true
      }
    }
})

listingSchema.post("findOneAndDelete",async(listing)=>{
   if(listing){
      await Review.deleteMany({_id: {$in:listing.review}})
   }
})

const Listing  = mongoose.model("Listing",listingSchema);  //the schema named listingSchema is stored in model (table) named Listing
module.exports = Listing;
