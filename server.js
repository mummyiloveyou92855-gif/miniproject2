const express = require("express");
const mongoose = require("mongoose");
const studentRoutes = require("./routes/studentroutes");

const app = express();

// Middleware
app.use(express.json());

// MongoDB Connection
mongoose.connect("mongodb://localhost:27017/")
.then(() => {
    console.log("MongoDB Connected Successfully");
})
.catch((err) => {
    console.log(err);
});

// Routes
app.use("/api/students", require("./routes/studentRoutes"));

// Home Route
app.get("/", (req,res)=>{
    res.send("Student Result Management System API Running...");
});

// Server
const PORT = 5000;

app.listen(5000, () => {
    console.log("Server running on port 5000");
});