let mongoose = require("mongoose");

let connectDB = async ()=>{
  try{
    await mongoose.connect("mongodb://localhost:27017/authDB");
    console.log("mongodb connected successfully");
  }catch(err){
    console.log("Error connecting to database");
  }
}

module.exports = connectDB;