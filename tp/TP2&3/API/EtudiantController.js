const mysqlConnection = require('./Connect');
exports.afficher= (req,resp)=>{
    mysqlConnection.query('select * from Etudiant' , (err,rows,fields)=>{
        if(!err)
            resp.send(rows);
        else
            console.log(err);
    }) 
}
exports.afficherbyid= (req,resp)=>{
    mysqlConnection.query('select * from Etudiant where id =?' ,[req.params.id],(err,rows,fields)=>{
        if(!err)
            resp.send(rows);
        else
            console.log(err);
    }) 
}
exports.ajouter= (req,resp)=>{
    mysqlConnection.query('Insert into Etudiant set Date_Naiss= ? , Nom= ? , Prenom= ?' ,[req.body.Date_Naiss , req.body.Nom, req.body.prenom],(err,rows,fields)=>{
        if(!err)
            resp.send('Added successfully');
        else
            console.log(err);
    }) 
}
exports.modifier= (req,resp)=>{
    mysqlConnection.query('Update Etudiant set Date_Naiss= ? , Nom= ? , Prenom= ? where id = ?' ,[req.body.Date_Naiss , req.body.Nom, req.body.prenom , req.params.id],(err,rows,fields)=>{
        if(!err)
            resp.send('Update successfully');
        else
            console.log(err);
    })
}
exports.supprimer= (req,resp)=>{
    mysqlConnection.query('Delete from Etudiant where id= ?' ,[req.params.id],(err,rows,fields)=>{
        if(!err)
            resp.send('Deleted successfully');
        else
            console.log(err);
    })
}