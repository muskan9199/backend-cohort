 const express = require("express")
const connectTODb = require("./config/database")
const noteModel = require("./model/notes.model")

app.use(express.json())

app.post("/notes",(req,res)=>{
    const{title,description} = req.body
})
 const app = express();

  connectTODb()

  noteModel.create({
    title,description
  })

 module.exports = app;