module.exports = function(app){
    const etds = require('./EtudiantController');
    app.get('/etudiants',etds.afficher)
    app.get('/etudiants/:id',etds.afficherbyid)
    app.post('/etudiants/', etds.ajouter)
    app.put('/etudiants/', etds.modifier)
    app.delete('/etudiants/:id', etds.supprimer)
}