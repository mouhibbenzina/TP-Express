const express = require('express');
var app =express();
const bodyparser=require('body-parser');
const mysqlConnection = require('./API/Connect');
app.use(bodyparser.json());

mysqlConnection.connect((err)=>{
    if(!err)
        console.log('DB connection successful');
    else
        console.log('DB connection failed');
});
require('./API/Route')(app);
app.listen(3000,()=>console.log('Express Server is runing at port no :3000'));