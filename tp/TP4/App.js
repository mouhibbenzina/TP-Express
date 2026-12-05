var express= require("express");
var app =express();
var bodyParser = require('body-parser');
app.use(bodyParser.json())
app.use(function (req , res, next){
    res.setHeader('Access-Control-Allow-Origin', 'http://localhost:3000');
    res.setHeader('Access-Control-Allow-Methods' , 'GET , POST, OPTIONS ,PUT , PATCH , DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-with , content-type');
    res.setHeader('Access-Control-Allow-Credentials', true);
    next();
})
const db = require('./config/db.config');
db.sequelize.sync({force: true}).then(()=>{
    console.log('Drop and Resync with {force : true}');
});
require('./route/customer.route')(app);
var server=app.listen(8001, function(){
    var host =server.address().address
    var port = server.address().port
    console.log("App listening at http://%s:%s",host,port)
})