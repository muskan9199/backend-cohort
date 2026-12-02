const express = require("express");
const noteModel = require("./model/notes.model");
const cors = require("cors")
const path = require("path")

const app = express();
app.use(express.json());
app.use(cors())


/* GET API
app.get("/notes", (req, res) => {
    res.send("get the notes successfully");
});

// POST API
app.post("/notes", (req, res) => {
    const { title, description } = req.body;

    res.status(201).json({
        message: "notes created successfully",
        title: title,
        description: description
    });
});

// DELETE API
app.delete("/notes/:id", (req, res) => {
    const id = req.params.id;

    res.send(`notes with this ${id} is deleted successfully`);
});

// PUT API
app.put("/notes/:id", (req, res) => {
    const id = req.params.id;
    const { title } = req.body;

    res.send(`note ${id} updated successfully with title ${title}`);
});
*/





//connection of rest api nd mongodb
// create operation

app.get("/notes", async (req, res) => {
    const notes = await noteModel.find();

    res.status(200).json(notes);
});


app.post("/notes" , async (req,res)=>{
   const{title,description} = req.body;

   const note =  await noteModel.create({
      title,
      description
   })
   res.status(201).json(note);
})

//delete operation 
app.delete("/notes/:id", async (req, res) => {
  const id = req.params.id

  await noteModel.findByIdAndDelete(id)

  res.status(200).json({
    message: "Note deleted successfully"
  })
})

//another API
app.use("*name" , (req,res)=>{
    res.sendFile(path.join(__dirname, ".." ,"/public/index.html"))
})


// Serve frontend static files
app.use(express.static(path.join(__dirname, "../public")));

// React frontend fallback
app.get("/{*splat}", (req, res) => {
    res.sendFile(path.join(__dirname, "../public/index.html"));
});

module.exports = app;
module.exports = app;