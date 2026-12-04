const express = require("express");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");

const authRouter = require("./routes/auth");

const app = express();

app.use(cookieParser());
app.use(bodyParser.json());

app.use("/auth", authRouter);

module.exports = app;
