require('dotenv').config()
const bodyParser = require('body-parser');
const express = require('express');
const connectDB = require('./configs/dbconfig');
const authEndpoint = require('./routes/auth.routes');
const reserveEndpoint = require('./routes/reserve.routes');

const app = express();


app.use(bodyParser.json());

connectDB();

app.use(express.static("public")); // for JS
app.set("view engine", "ejs");


app.use('/api/auth', authEndpoint);
app.use('/api/reserve', reserveEndpoint);

// Render pages
app.get("/", async (req , res) => res.render("home"))
app.get("/signup", (req, res) => res.render("signup"));
app.get("/login", (req, res) => res.render("login"));
app.get("/add-user", (req, res) => res.render("addUser"));
app.get("/reserveTable", (req, res) => res.render("reserveTable"));




app.listen(process.env.PORT || 3000, () => {
    console.log("Server is running on port 3000");
});


