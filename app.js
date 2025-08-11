const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const app = express();

// Connexion à MongoDB
mongoose.connect('mongodb://localhost:27017/etat_civil_tchad', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('Connecté à MongoDB'))
.catch(err => console.error('Erreur de connexion à MongoDB:', err));

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Routes
app.use('/api/naissances', require('./routes/naissances'));
app.use('/api/mariages', require('./routes/mariages'));
app.use('/api/deces', require('./routes/deces'));
app.use('/api/dashboard', require('./routes/dashboard'));
app.use('/api/actes', require('./routes/actes'));

// Routes pour les vues
app.get('/naissance', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'naissance-form.html'));
});

app.get('/dashboard', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'dashboard.html'));
});

app.get('/recherche', (req, res) => {
  res.sendFile(path.join(__dirname, 'views', 'search.html'));
});

// Démarrer le serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Serveur démarré sur le port ${PORT}`);
});