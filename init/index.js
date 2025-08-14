const mongoose = require("mongoose");
const initdata = require("./data.js");  //data required
const Listing = require("../models/listing.js")    //schema of the data required


const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";   //DB created

main()
.then(()=>{
    console.log("Connected to db");
})
.catch((err)=>{
    console.log(err);
})

async function main() {
    await mongoose.connect(MONGO_URL);  // connect to created DB
}

const initDB = async () => {      //inserting data from file to DB
    await Listing.deleteMany({});
    initdata.data= initdata.data.map((obj)=>({...obj, owner:"689450ca4eb5375af61bebba",}))
    await Listing.insertMany(initdata.data);
    console.log("Data was initialized");    
    }

initDB();