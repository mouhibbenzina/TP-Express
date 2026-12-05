const mysql = require('mysql2');
var mysqlConnection = mysql.createConnection({
    host:'localhost' ,
    user:'root',
    password:'',
    database:'tpexpress',
    multipleStatements:true
});
module.exports = mysqlConnection;