const mongoose = require('mongoose');

const mariageSchema = new mongoose.Schema({
  numeroActe: { type: String, required: true, unique: true },
  nomEpoux: { type: String, required: true },
  prenomEpoux: { type: String, required: true },
  nomEpouse: { type: String, required: true },
  prenomEpouse: { type: String, required: true },
  dateMariage: { type: Date, required: true },
  lieuMariage: { type: String, required: true },
  temoins: [{
    nom: String,
    prenom: String
  }],
  officierEtatCivil: { type: String, required: true },
  commune: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Mariage', mariageSchema);