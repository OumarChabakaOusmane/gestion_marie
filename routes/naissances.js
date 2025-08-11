const express = require('express');
const router = express.Router();
const Naissance = require('../models/naissance');

// Enregistrer un nouvel acte de naissance
router.post('/', async (req, res) => {
  try {
    const nouvelleNaissance = new Naissance(req.body);
    await nouvelleNaissance.save();
    res.status(201).json({ message: 'Acte de naissance enregistré avec succès' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Lister tous les actes de naissance
router.get('/', async (req, res) => {
  try {
    const naissances = await Naissance.find().sort({ createdAt: -1 });
    res.json(naissances);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;