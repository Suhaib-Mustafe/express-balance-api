//createing router
const express = require("express");
const app = express();
const router = express.Router();

router.get("/", (req, res) => {
    res.send("welcome to the login page");
});

app.use("/login", router);

module.exports = router;

