//making first middle ware
const express = require("express");
const app = express();
const port = 4000;

app.listen(port, () =>{
    console.log("server is running on  " + port)
})
app.get("/", (req, res) => {
    res.send("soo dhawow macmiil");
});
function login(req, res, next){
    console.log("login successful");
    next();
}