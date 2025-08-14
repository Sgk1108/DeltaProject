// This file is refered from "joi" website and even installing joi npm package which is used for disabling validationErrors 

const Joi = require('joi');
const reviews = require('./models/reviews');

module.exports.listingSchema = Joi.object({
    listing :Joi.object({
        title: Joi.string().required(),
        description : Joi.string().required(),
        location : Joi.string().required(), 
        country : Joi.string().required(),
        price: Joi.string().required().min(0),
        image: Joi.string().allow("",null)
    })
})

module.exports.reviewsSchema = Joi.object({
    review : Joi.object({
      rating:Joi.number().required().min(1).max(5),
      comment : Joi.string().required(),
    }).required(),
})