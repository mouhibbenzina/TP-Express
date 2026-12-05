const etudiant = require('../Controllers/Etudiantcontroller');

module.exports = (app) =>
    app.get('/etudiant', etudiant.affiche);
