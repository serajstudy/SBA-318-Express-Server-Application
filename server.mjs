// Imports
import express from "express";


// Setup
const app = express();
const PORT = 3000;

// Middleware



// Routes

app.get("/",(req,res)=>{
    res.send("Testing Home Path");

});

app.post("/", (req, res) => {
  res.send(`Testing, Post Route`);
});




// Global Err Handling



// Listener

app.listen(PORT,()=>{
    console.log(`Serving running on PORT: ${PORT}`);

});









