module.exports = function wrapAsync(fn){
    return function(req, res , next){
        fn(req, res , next).catch(next);
    }

};

//wrapAsync is a function which returns another function
//Arguments of this wrapAsync is also a function "fn" ,if there is an error it catch the error & perform next(error)