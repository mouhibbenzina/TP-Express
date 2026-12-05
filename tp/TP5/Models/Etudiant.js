const mongoose = require("mongoose");

const schema = mongoose.Schema({
    id: Object,
    Nom: String,
    Prenom: String,
});

module.exports = mongoose.model("Etudiant", schema);
