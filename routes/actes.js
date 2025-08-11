const express = require('express');
const router = express.Router();
const Naissance = require('../models/naissance');
const Mariage = require('../models/mariage');
const Deces = require('../models/deces');

// Recherche d'actes
router.post('/search', async (req, res) => {
  try {
    const { type, nom, prenoms, dateDebut, dateFin, commune, page = 1, limit = 10 } = req.body;
    const skip = (page - 1) * limit;
    
    let query = {};
    if (nom) query.$or = [{ nomEnfant: new RegExp(nom, 'i') }, { nomPere: new RegExp(nom, 'i') }, { nomMere: new RegExp(nom, 'i') }];
    if (prenoms) query.prenomsEnfant = new RegExp(prenoms, 'i');
    if (commune) query.commune = new RegExp(commune, 'i');
    
    if (dateDebut || dateFin) {
      query.dateNaissance = {};
      if (dateDebut) query.dateNaissance.$gte = new Date(dateDebut);
      if (dateFin) query.dateNaissance.$lte = new Date(dateFin);
    }
    
    let results = [];
    let total = 0;
    
    if (type === 'all' || type === 'naissance') {
      const naissances = await Naissance.find(query)
        .skip(skip)
        .limit(limit)
        .sort({ dateNaissance: -1 });
      
      naissances.forEach(n => {
        results.push({
          type: 'naissance',
          ...n.toObject()
        });
      });
      
      if (type === 'naissance') {
        total = await Naissance.countDocuments(query);
      }
    }
    
    // Mêmes requêtes pour mariage et décès (implémentation similaire)
    // ...
    
    if (type === 'all') {
      total = await Naissance.countDocuments(query) 
        + await Mariage.countDocuments(query)
        + await Deces.countDocuments(query);
    }
    
    res.json({
      results,
      total,
      page: parseInt(page),
      pages: Math.ceil(total / limit)
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;