const express = require("express")
const notesModel = require("./model/notes.model")

const app = express()

app.use(express.json())

app.get("/home", (req, res) => {
    res.send("heyyyayyyaaa, This is my home page")
})

app.post("/notes", async (req, res) => {
    const { title, description } = req.body

    const note = await notesModel.create({
        title,
        description
    })

    res.status(201).json({
        message: "note created successfully"
    })
})

module.exports = app