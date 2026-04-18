# 🚀 Comment lancer BrainCash

## 1. Installer les dépendances (1 seule fois)
Ouvre CMD Windows et tape:
```
cd C:\Users\fally\Documents\braincash
npm install
```

## 2. Lancer le serveur (chaque fois)
```
node backend/server.js
```
Tu dois voir:
```
🔥 Firebase connecté!
🚀 BrainCash + Firebase démarré!
✅ Données sauvegardées dans Firebase!
```

## 3. Ouvrir l'application
Dans VS Code → frontend/pages/index.html → clic droit → "Open with Live Server"

## Structure des fichiers
```
braincash/
├── backend/
│   └── server.js        ← Serveur + Firebase
├── frontend/
│   ├── css/style.css    ← Design
│   └── pages/
│       ├── index.html      ← Page d'accueil
│       ├── login.html      ← Connexion
│       ├── register.html   ← Inscription
│       ├── dashboard.html  ← Tableau de bord
│       ├── quiz.html       ← Quiz
│       ├── leaderboard.html← Classement
│       └── withdraw.html   ← Retrait
└── package.json
```
