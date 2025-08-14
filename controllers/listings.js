const Listing = require("../models/listing");
if(process.env.NODE_ENV != "production"){  //if(not deployed ti website) {use the ".env" file}
    require('dotenv').config()
}
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mapToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken});

module.exports.index = async(req,res)=>{
    const allListings = await Listing.find({})         //storing entire data in "alllistings" variable
    res.render("listings/index.ejs" ,{allListings})
};

module.exports.renderNewForm =(req,res)=>{     //display new list page
    res.render("listings/new.ejs");
}

module.exports.showListings =  async(req,res)=>{  //details of each id
        let {id} = req.params;
        const listing = await Listing.findById(id).populate({
            path: "review",
            populate:{
            path: "author",
            }
        }).populate("owner");
        if(!listing){
            req.flash("error","Listing you requested for does not exist!");
            return res.redirect("/listings")
        }
        let listingLocation = listing.location
        res.render("listings/show.ejs",{listing,mapToken,listingLocation})
    }

module.exports.createListing =  async(req,res,next)=>{   //inserts new data
        let response = await geocodingClient.forwardGeocode({
            query:req.body.listing.location ,
            limit: 1,
        })
        .send();
        
        let url = req.file.path
        let filename = req.file.filename
        const newlisting = new Listing(req.body.listing);    // we created new instance to the table
        newlisting.owner = req.user._id;
        newlisting.image = {url, filename};
        newlisting.geometry = response.body.features[0].geometry
        await newlisting.save();
        req.flash("success","New listing created!!");
        res.redirect("/listings")
        }

module.exports.renderEditForm = async(req,res)=>{  //displays edit page
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error","Listing you requested for does not exist!");
        return res.redirect("/listings")
    }
    let originalImageUrl  = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload","/upload/h_300,w_250")         //replace() is function of javascript itself
    res.render("listings/edit.ejs",{listing, originalImageUrl});
    
}
     
module.exports.updateListing = async (req,res)=>{   //Edits the page
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id,{...req.body.listing});  //it has all info ie.req.body except image
    if(typeof req.file != "undefined"){
        let url = req.file.path
        let filename = req.file.filename
        listing.image = {url, filename};
        await listing.save()
        req.flash("success"," listing updated!!");
        res.redirect(`/listings/${id}`);
    }
}

module.exports.destroyListing =async (req,res)=>{    //Delete a listing
    let {id} = req.params;  
    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    req.flash("success","Listing deleted!!");
    res.redirect("/listings")
}