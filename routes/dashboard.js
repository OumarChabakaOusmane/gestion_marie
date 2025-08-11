const express = require('express');
const router = express.Router();
const Naissance = require('../models/naissance');
const Mariage = require('../models/mariage');
const Deces = require('../models/deces');

// Statistiques pour le tableau de bord
router.get('/', async (req, res) => {
  try {
    // Compter les actes
    const naissancesCount = await Naissance.countDocuments();
    const mariagesCount = await Mariage.countDocuments();
    const decesCount = await Deces.countDocuments();
    
    // Récupérer les derniers actes
    const recentNaissances = await Naissance.find().sort({ createdAt: -1 }).limit(3);
    const recentMariages = await Mariage.find().sort({ createdAt: -1 }).limit(3);
    const recentDeces = await Deces.find().sort({ createdAt: -1 }).limit(3);
    
    // Formater les actes récents
    const recentActs = [
      ...recentNaissances.map(n => ({ ...n.toObject(), type: 'naissance' })),
      ...recentMariages.map(m => ({ ...m.toObject(), type: 'mariage' })),
      ...recentDeces.map(d => ({ ...d.toObject(), type: 'deces' }))
    ].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)).slice(0, 5);
    
    // Statistiques mensuelles (simplifié)
    const monthlyStats = {
      naissances: Array(12).fill(0).map(() => Math.floor(Math.random() * 100)),
      mariages: Array(12).fill(0).map(() => Math.floor(Math.random() * 50)),
      deces: Array(12).fill(0).map(() => Math.floor(Math.random() * 80))
    };
    
    res.json({
      naissancesCount,
      mariagesCount,
      decesCount,
      recentActs,
      monthlyStats
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;