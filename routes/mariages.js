const express = require('express');
const router = express.Router();
const Mariage = require('../models/mariage'); // À créer aussi (voir étape 2)

// Enregistrer un nouveau mariage
router.post('/', async (req, res) => {
  try {
    const nouveauMariage = new Mariage(req.body);
    await nouveauMariage.save();
    res.status(201).json({ message: 'Mariage enregistré avec succès' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Lister tous les mariages
router.get('/', async (req, res) => {
  try {
    const mariages = await Mariage.find().sort({ dateMariage: -1 });
    res.json(mariages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;