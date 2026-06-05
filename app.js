const express = require("express");
const app = express();
const mongoose = require("mongoose");
const ejsMate= require("ejs-mate");
const path = require("path");

app.set("view engine" , "ejs");
app.set("views" , path.join(__dirname , "views"));
app.engine("ejs" , ejsMate);

app.use(express.static(path.join(__dirname , "public")));


app.get("/" , (req,res) => {
    res.render("index");
})
app.get("/about-us", (req, res) => {
    res.render("about");
})
app.get("/explore", (req, res) => {
    res.render("explore");
})



app.listen(8080 , () => {
    console.log("Server is listining to port 8080")
});
