const express = require("express");
const session = require("express-session");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));
app.set("view engine", "ejs");

app.use(session({
    secret: "supersecretkey",
    resave: false,
    saveUninitialized: false
}));

mongoose.connect(process.env.MONGO_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

app.use("/", require("./routes/authRoutes"));
app.use("/", require("./routes/dashboardRoutes"));

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});
