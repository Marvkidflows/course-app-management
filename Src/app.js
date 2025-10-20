// ✅ Import dependencies
const express = require("express");
const dotenv = require("dotenv");
const mongoose = require ('mongoose')
const courseEndpoints = require('./endpoints/course')
const studentEndpoints = require('./endpoints/student')
const notFoundHandler = require('./Middleware/notFoundHandler')
const courseModel = require('./models/course')
const connectToDB = require("./Utils/db"); 
const authEndpoints = require('./endpoints/auth')
// ✅ Configure environment variables
dotenv.config();

// ✅ Initialize Express app
const app = express();


// ✅ Middleware for JSON parsing
app.use(express.json());

app.use('/api',courseEndpoints)
app.use('/api',studentEndpoints)
// ✅ Connect to DB (from Utils/db.js)
app.use(notFoundHandler)
connectToDB();

// 🚀 Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});

//node js its a server side programming lang the term server side  data centax
//parts of a request
// header-its about information you re sending
//body-post
//querey parameter its the information we send to the server its always ?key value
//params-its an adddress(url)
//pathparameters anything accepting dynamic value it tells the url where to locate/ampersand is &to join query params

//header
//node package manager (npm)
//structured dbms
//no sql mongo