const User = require("../models/user.js")

module.exports.renderSignUpForm = (req,res)=>{
    res.render("user/singup.ejs")
}

module.exports.signUp = async(req,res)=>{   //saves signup into db
    try{
        let {username, email, password}= req.body;                              
        const newUser =  new User({email, username});                    //Note:imp!!!
        const registeredUser = await User.register(newUser, password);  //User.register(user, password, cb)  cb means callBack & it even checks wether users are unique or not
        req.login(registeredUser,(err)=>{
            if (err) { return next(err);}
            req.flash("success","Welcome to Wanderlust")
            res.redirect("/listings")
        })
    
    }catch(e){
       req.flash("error",e.message)
       res.redirect("/signup")
    }
}

module.exports.renderLoginForm = (req,res)=>{
    res.render("user/login.ejs");
}

module.exports.login =  async (req,res)=>{
       req.flash("success","Welocom to wanderlust!..You loged in!");
       let redirectUrl = res.locals.redirectUrl || "/listings"
       res.redirect(redirectUrl)  //check in middleware.js " req.session.redirect = req.originalUrl " -> this redirects to the page the user was stoped from,bcoz he did'nt login
    }

module.exports.logout = (req,res,next)=>{
    req.logout((err)=>{           
       if(err){
        return next(err);
       }else{
        req.flash("success","You are logged out")
        res.redirect("/listings")
       }
    })
    
}