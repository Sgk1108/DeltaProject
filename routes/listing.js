const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const {listingSchema} = require("../schema.js");
const ExpressError = require("../utils/ExpressError.js");
const Listing = require("../models/listing.js")  //our mode is stored in listing.js
const  {isLoggedIn,isOwner,validateListing} = require("../middleware.js")
const listingController = require("../controllers/listings.js")
const multer = require("multer");
const {storage} = require("../cloudConfig.js")
const upload = multer({storage})


router.route("/")
         
    .get(wrapAsync(listingController.index))   //Index Route [display titles (render to index.ejs)]

    .post(          //Create Route[inserts new data]
     isLoggedIn,                        
     upload.single('listing[image]'),    //brings data to req  ,ie. req.file
     validateListing ,
     wrapAsync(listingController.createListing)
    )      

                                                       
router.get("/new",                                     //New Route[display new list page]
    isLoggedIn,
    listingController.renderNewForm
);    


router.route("/:id")
        .get(wrapAsync(listingController.showListings))      //Show Route[details of each id ] 

        
        .put(                                           //Update Route[Edits the page]
        isLoggedIn,
        isOwner,
        upload.single('listing[image]'),    //brings data to req  ,ie. req.file
        validateListing,
        wrapAsync(listingController.updateListing )
        ) 

        .delete(                                  //Delete Route[Delete a listing]
        isLoggedIn,
        wrapAsync(listingController.destroyListing)
        )     
    

                                                     //Edit Route[displays edit page]
router.get("/:id/edit",
    isLoggedIn,
    isOwner,
    wrapAsync(listingController.renderEditForm)
)     


module.exports = router;

