const mongoose = require("mongoose")

function connectTODb(){
    mongoose.connect("mongodb+srv://muskan:919972@cluster0.ee1iasl.mongodb.net/day-7")
    .then(()=>{
        console.log("connected to db")
    })
}

module.exports = connectTODb