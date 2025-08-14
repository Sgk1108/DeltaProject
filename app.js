//packages
if(process.env.NODE_ENV != "production"){  //if(not deployed ti website) {use the ".env" file}
    require('dotenv').config()
}

const express = require("express");
const app = express();
const mongoose = require("mongoose");
const path = require("path");
const methodOverride = require("method-override") 
const ejsMate = require("ejs-mate");
const wrapAsync = require("./utils/wrapAsync.js");
const ExpressError = require("./utils/ExpressError.js");
const {listingSchema,reviewsSchema} = require("./schema.js");
const Review = require("./models/reviews.js");
const session = require('express-session')  //cookies(check in classroom floder within ProjectWanderlust)
const MongoStore = require('connect-mongo');
const flash = require("connect-flash");   //creates flash messages
const passport = require("passport");   //verifying username and password credentials, delegated authentication
const LocalStrategy =  require("passport-local")
const User = require("./models/user.js")


//ROUTES
const listingfile = require("./routes/listing.js")
const reviewsfile = require("./routes/reviews.js")
const userfile = require("./routes/user.js")

const dbUrl = process.env.ATLASDB_URL;

const store= MongoStore.create({
    mongoUrl:dbUrl,
    crypto: {
    secret: process.env.SECRETE 
    },
    touchAfter: 24*60*60
})
store.on("error",()=>{
    console.log("Error in MONGO SESSION",err);
})

const sessionOptions = {          //if doubt check classroom folder
  store,
  secret: process.env.SECRETE ,
  resave: false,
  saveUninitialized: true,
  cookie:{
    expires: Date.now()+ 7 * 24 * 60 * 60 * 1000 ,    //[7*24*60*60*1000]millisec in a week
    maxAge : 7 * 24 * 60 * 60 * 1000,
    httpOnly : true,
}
}

app.use(session(sessionOptions));     //if doubt check classroom folder
app.use(flash())                      //if doubt check classroom folder
app.use(passport.initialize())
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()))
passport.serializeUser(User.serializeUser());   //Generates a function that's used by Passport to serialize users into the session
passport.deserializeUser(User.deserializeUser());  //similar to above, but deserialize users[maximum days that user can be loged in]

app.use((req,res,next)=>{           //if doubt check classroom folder
    res.locals.success = req.flash("success");
    res.locals.error = req.flash("error");
    res.locals.currentUser = req.user;   //"user" is  keyword of Passport.js When a user login
    next();
})

// app.get("/demo",async(req,res)=>{
//     let fakeUser = new User({             // This is from npm Package "passport-local-mongoose" doc
//         email: "Student@gmail.com",       //User.register(user, password, cb) checks if User is unique or not
//         username : "delta-student"
//     })
//      let registeredUser = await User.register(fakeUser,"helloWorld@123")  //helloWorld@123 is password & User.register(user, password, cb)  cb means callBack .
//      res.send(registeredUser);
//     })

app.set("view engine","ejs");
app.set("views",path.join(__dirname, "/views"));
app.use( express.urlencoded({extended:true}) );
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname,"/public")))



main()
.then(()=>{
    console.log("Connected to db");
})
.catch((err)=>{
    console.log(err);
})

async function main() {
    await mongoose.connect(dbUrl);  // connect to created DB
}

app.use("/listings",listingfile)                              //"listingfile" is word ie. required at the starting of this file, "/listings" is common in all routs of listing.js
app.use("/listings/:id/reviews",reviewsfile)                   //"reviewsfile" is word ie. required at the starting of this file,"/listings/:id/reviews" is common in all routs of reviews.js
app.use("/" ,userfile)

// app.get("/",(req,res)=>{     //home page
//     res.send("Hellow ,i am root");
// });



app.all("*",(req,res,next)=>{
    next(new ExpressError(404,"Page not found!"))
})

app.use((err, req, res , next)=>{
    let{statusCode=500, message="Something went wrong"}= err
    res.status(statusCode).render("listings/error.ejs",{err})
})

app.listen(8080,()=> console.log("Server is listening to port 8080"))

//process of creating
//models--> app.js  --> routesFolder -->views(ejs)