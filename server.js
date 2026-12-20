const express = require("express");
const app = express();
app.get("/", (req, res) => res.send("Auth Starter"));
app.listen(3000);
