 const mongoose = require("mongoose")
 
 function connectToDb(){
    mongoose.connect("mongodb+srv://Muskan:9199729199@cluster0.8t3fnoy.mongodb.net/day-5")
    .then(()=>{
      console.log("Connected to database")
    })
 }
 connectToDb();
 
 const app = require('./src/app');

 app.listen(3000,()=>{
    console.log("serevr is running on port 3000")
 })