let etudiant = require("../Models/Etudiant");

module.exports = {
    async affiche(req, res) {
        const etds = await etudiant.find();
        res.send(etds);
    },
}
