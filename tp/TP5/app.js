require('dotenv').config();
const express = require('express');
var app = express();
const mongoose = require('mongoose');
const connectDB = require('./config/dbConn.js');
var bodyParser = require('body-parser');
mongoose.set("debug", true);
mongoose.set("strictQuery", false);
const options = {
    strict: "throw",
    strictQuery: false
};

const eventSchema = new mongoose.Schema({ time: Date }, options);
const Event = mongoose.model("Event", eventSchema);

connectDB();
app.use(express.json());
app.use(bodyParser.urlencoded({ extended: true }));
require('./Routes/Route')(app);

mongoose.connection.once('open', () => {
    console.log("Connected to MongoDB");
    app.listen(3500, () => console.log('Express server is runnig at port no : 3500'));
});
