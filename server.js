const express = require("express");
const app = express();


app.get("/", (req, res) => {
  res.send("soo dhawow macmiil");
});

const balance = [{ message: "hadhaagaagu waa 400.000" }];

app.get("/balance", (req, res) => {
  res.send(balance);
});

app.post("/balance", (req, res) => {
  res.send("hadhaagaagu kuguma filna thank you! " + balance[0].message);
});

app.listen(3000, () => {
  console.log("Server is running on port 3000");
});