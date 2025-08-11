const mongoose = require('mongoose');

const naissanceSchema = new mongoose.Schema({
  numeroActe: { type: String, required: true, unique: true },
  nomEnfant: { type: String, required: true },
  prenomsEnfant: { type: String, required: true },
  dateNaissance: { type: Date, required: true },
  lieuNaissance: { type: String, required: true },
  sexe: { type: String, enum: ['M', 'F'], required: true },
  nomPere: { type: String, required: true },
  nomMere: { type: String, required: true },
  dateDeclaration: { type: Date, default: Date.now },
  declarant: { type: String, required: true },
  officierEtatCivil: { type: String, required: true },
  commune: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Naissance', naissanceSchema);