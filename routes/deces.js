const express = require('express');
const router = express.Router();
const Deces = require('../models/deces'); // À créer aussi (voir étape 2)

// Enregistrer un nouveau décès
router.post('/', async (req, res) => {
  try {
    const nouveauDeces = new Deces(req.body);
    await nouveauDeces.save();
    res.status(201).json({ message: 'Décès enregistré avec succès' });
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// Lister tous les décès
router.get('/', async (req, res) => {
  try {
    const deces = await Deces.find().sort({ dateDeces: -1 });
    res.json(deces);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;