const mongoose = require('mongoose');

const decesSchema = new mongoose.Schema({
  numeroActe: { type: String, required: true, unique: true },
  nomDefunt: { type: String, required: true },
  prenomsDefunt: { type: String, required: true },
  dateDeces: { type: Date, required: true },
  lieuDeces: { type: String, required: true },
  causeDeces: String,
  nomPereDefunt: String,
  nomMereDefunt: String,
  declarant: { type: String, required: true },
  officierEtatCivil: { type: String, required: true },
  commune: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Deces', decesSchema);