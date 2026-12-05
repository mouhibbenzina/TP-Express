const express = require('express');
const app = express();




app.get("/",function(req,resp)
{
    resp.send("Salam Alaikum !!");
})
app.listen(3000);