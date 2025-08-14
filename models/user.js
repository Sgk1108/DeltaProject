let mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose")

const userSchema = new Schema({    //syntax: from npm package "passport-local-mongoose" doc
    email :{
     type:String,
     required :true
    }
})
userSchema.plugin(passportLocalMongoose);  //syntax: from npm package "passport-local-mongoose" doc
                                    //plugin creates hashing and salting to password as, passport-local-mongoose is npm package
module.exports = mongoose.model('User',userSchema)