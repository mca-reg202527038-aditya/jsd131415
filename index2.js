const express = require("express");
const app = express();

app.get("/", (req, res) => {
    res.send("Hello express 63 joseph")
});


app.listen(3000, () => {
    console.log("Server is running");
});