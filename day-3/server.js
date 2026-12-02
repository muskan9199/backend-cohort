const express = require("express");

const app = express();

app.use(express.json());

app.post("/", (req, res) =>{
    console.log(req.body);
    res.send("Hello from server");
});

app.listen(3000 , () =>{
    console.log("server running on port 3000")
})