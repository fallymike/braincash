// ========================================
// 🧠 BrainCash - Serveur Principal (Firebase)
// ========================================

const express = require('express');
const cors = require('cors');
const { initializeApp } = require('firebase/app');
const {
  getFirestore, collection, doc, setDoc, getDoc,
  getDocs, addDoc, query, orderBy, limit, updateDoc, increment
} = require('firebase/firestore');

const app = express();
app.use(cors());
app.use(express.json());

// ── CONFIG FIREBASE ──
const firebaseConfig = {
  apiKey: "AIzaSyCpkPcrSOTx3rmGUTPR-PlLL7sao0Nuuf",
  authDomain: "braincash-381bf.firebaseapp.com",
  projectId: "braincash-381bf",
  storageBucket: "braincash-381bf.firebasestorage.app",
  messagingSenderId: "57003984315",
  appId: "1:57003984315:web:49a7815d0bb685014dbb1e"
};

const firebaseApp = initializeApp(firebaseConfig);
const db = getFirestore(firebaseApp);
console.log('🔥 Firebase connecté!');

// ── TOUTES LES QUESTIONS ──
const questions = [
  // CAMEROUN
  { id: 1,  question: "Quelle est la capitale du Cameroun?", options: ["Douala", "Yaoundé", "Bafoussam", "Garoua"], answer: "Yaoundé", points: 100, category: "Cameroun" },
  { id: 2,  question: "En quelle année le Cameroun a-t-il eu son indépendance?", options: ["1958", "1960", "1962", "1965"], answer: "1960", points: 100, category: "Cameroun" },
  { id: 3,  question: "Quelle langue est officielle au Cameroun?", options: ["Français seulement", "Anglais seulement", "Français et Anglais", "Arabe"], answer: "Français et Anglais", points: 100, category: "Cameroun" },
  { id: 4,  question: "Quel fleuve passe par Yaoundé?", options: ["Wouri", "Sanaga", "Mfoundi", "Bénoué"], answer: "Mfoundi", points: 100, category: "Cameroun" },
  { id: 5,  question: "Quelle est la plus grande ville du Cameroun?", options: ["Yaoundé", "Bafoussam", "Douala", "Garoua"], answer: "Douala", points: 100, category: "Cameroun" },
  { id: 6,  question: "Quel est le surnom de l'équipe nationale de football du Cameroun?", options: ["Les Éléphants", "Les Lions Indomptables", "Les Étoiles", "Les Aigles"], answer: "Les Lions Indomptables", points: 100, category: "Cameroun" },
  { id: 7,  question: "Combien de régions compte le Cameroun?", options: ["8", "9", "10", "12"], answer: "10", points: 100, category: "Cameroun" },
  { id: 8,  question: "Quel est le plus haut sommet du Cameroun?", options: ["Mont Manengouba", "Mont Cameroun", "Mont Mbam", "Mont Oku"], answer: "Mont Cameroun", points: 100, category: "Cameroun" },
  // SPORT
  { id: 9,  question: "Combien de joueurs dans une équipe de football?", options: ["9", "10", "11", "12"], answer: "11", points: 100, category: "Sport" },
  { id: 10, question: "Dans quel sport utilise-t-on un volant?", options: ["Tennis", "Badminton", "Squash", "Ping-pong"], answer: "Badminton", points: 100, category: "Sport" },
  { id: 11, question: "Combien de sets pour gagner à Wimbledon (hommes)?", options: ["2", "3", "4", "5"], answer: "3", points: 100, category: "Sport" },
  { id: 12, question: "Quel pays a gagné le plus de Coupes du Monde de football?", options: ["Allemagne", "Italie", "Argentine", "Brésil"], answer: "Brésil", points: 100, category: "Sport" },
  { id: 13, question: "Combien de points vaut un essai au rugby?", options: ["3", "4", "5", "6"], answer: "5", points: 100, category: "Sport" },
  { id: 14, question: "Dans quel sport parle-t-on de grand chelem?", options: ["Football", "Tennis", "Boxe", "Natation"], answer: "Tennis", points: 100, category: "Sport" },
  { id: 15, question: "Quel club a remporté le plus de Ligues des Champions?", options: ["Barcelona", "Bayern Munich", "Real Madrid", "Liverpool"], answer: "Real Madrid", points: 100, category: "Sport" },
  { id: 16, question: "Combien de joueurs dans une équipe de basketball?", options: ["4", "5", "6", "7"], answer: "5", points: 100, category: "Sport" },
  // TECHNOLOGIE
  { id: 17, question: "Qui est le créateur de Facebook?", options: ["Steve Jobs", "Bill Gates", "Mark Zuckerberg", "Elon Musk"], answer: "Mark Zuckerberg", points: 100, category: "Technologie" },
  { id: 18, question: "Que signifie HTTP?", options: ["High Text Transfer Protocol", "HyperText Transfer Protocol", "Hyper Transfer Text Program", "High Transfer Text Program"], answer: "HyperText Transfer Protocol", points: 100, category: "Technologie" },
  { id: 19, question: "Qui a fondé Microsoft?", options: ["Steve Jobs", "Bill Gates", "Elon Musk", "Jeff Bezos"], answer: "Bill Gates", points: 100, category: "Technologie" },
  { id: 20, question: "Quel langage est utilisé pour créer des pages web?", options: ["Python", "Java", "HTML", "C++"], answer: "HTML", points: 100, category: "Technologie" },
  { id: 21, question: "Que signifie CPU?", options: ["Central Processing Unit", "Computer Personal Unit", "Central Program Utility", "Core Processing Unit"], answer: "Central Processing Unit", points: 100, category: "Technologie" },
  { id: 22, question: "Quel est le système d'exploitation mobile de Google?", options: ["iOS", "Windows Mobile", "Android", "HarmonyOS"], answer: "Android", points: 100, category: "Technologie" },
  { id: 23, question: "Combien de bits dans un octet?", options: ["4", "6", "8", "16"], answer: "8", points: 100, category: "Technologie" },
  { id: 24, question: "Qui a créé le langage Python?", options: ["James Gosling", "Guido van Rossum", "Brendan Eich", "Dennis Ritchie"], answer: "Guido van Rossum", points: 100, category: "Technologie" },
  // CULTURE GÉNÉRALE
  { id: 25, question: "Quel est le plus grand océan du monde?", options: ["Atlantique", "Indien", "Arctique", "Pacifique"], answer: "Pacifique", points: 100, category: "General" },
  { id: 26, question: "Quel est le symbole chimique de l'eau?", options: ["O2", "H2O", "CO2", "HO"], answer: "H2O", points: 100, category: "General" },
  { id: 27, question: "Quel est le plus grand pays d'Afrique?", options: ["Nigeria", "Soudan", "Algérie", "RDC"], answer: "Algérie", points: 100, category: "General" },
  { id: 28, question: "Combien de pays composent l'Afrique?", options: ["48", "52", "54", "57"], answer: "54", points: 100, category: "General" },
  { id: 29, question: "Quelle est la plus haute montagne du monde?", options: ["K2", "Mont Blanc", "Everest", "Kilimandjaro"], answer: "Everest", points: 100, category: "General" },
  { id: 30, question: "Combien de continents y a-t-il sur Terre?", options: ["5", "6", "7", "8"], answer: "7", points: 100, category: "General" },
  { id: 31, question: "Quelle est la monnaie du Cameroun?", options: ["Naira", "Cedi", "FCFA", "Shilling"], answer: "FCFA", points: 100, category: "General" },
  { id: 32, question: "Combien de cordes a une guitare classique?", options: ["4", "5", "6", "7"], answer: "6", points: 100, category: "Culture" },
];

// ── TEST ──
app.get('/', (req, res) => res.json({ message: '🧠 BrainCash fonctionne!' }));

// ── INSCRIPTION ──
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, phone, password, referralCode } = req.body;
    if (!name || !email || !phone || !password)
      return res.status(400).json({ message: 'Veuillez remplir tous les champs' });

    const userRef = doc(db, 'users', email);
    if ((await getDoc(userRef)).exists())
      return res.status(400).json({ message: 'Email déjà utilisé' });

    const myReferralCode = name.substring(0, 4).toUpperCase() + Math.random().toString(36).substring(2, 6).toUpperCase();
    await setDoc(userRef, { name, email, phone, password, points: 0, balance: 0, referralCode: myReferralCode, referredBy: referralCode || null, createdAt: new Date().toISOString() });

    console.log('✅ Nouveau compte:', name);
    res.status(201).json({ message: 'Compte créé avec succès! 🎉', token: 'token_' + email, user: { id: email, name, email, points: 0, balance: 0, referralCode: myReferralCode } });
  } catch (e) { res.status(500).json({ message: 'Erreur: ' + e.message }); }
});

// ── CONNEXION ──
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const snap = await getDoc(doc(db, 'users', email));
    if (!snap.exists() || snap.data().password !== password)
      return res.status(400).json({ message: 'Email ou mot de passe incorrect' });

    const u = snap.data();
    console.log('✅ Connexion:', u.name);
    res.json({ message: 'Connexion réussie! 👋', token: 'token_' + email, user: { id: email, name: u.name, email: u.email, points: u.points, balance: u.balance, referralCode: u.referralCode } });
  } catch (e) { res.status(500).json({ message: 'Erreur: ' + e.message }); }
});

// ── QUIZ ──
// --- DANS SERVER.JS ---

// 1. On envoie les questions SANS la réponse "answer"
app.get('/api/quiz/:category', (req, res) => {
  const { category } = req.params;
  let filtered = category === 'General' ? questions : questions.filter(q => q.category === category);
  
  // On mélange et on prend 5 questions
  filtered = filtered.sort(() => Math.random() - 0.5).slice(0, 5);
  
  // CRITIQUE : On ne renvoie QUE l'id, la question et les options (pas la réponse !)
  res.json(filtered.map(q => ({ 
    id: q.id, 
    question: q.question, 
    options: q.options, 
    points: q.points 
  })));
});

// 2. La vérification se fait ici (déjà présente mais à bien lier au frontend)
app.post('/api/quiz/answer', async (req, res) => {
  try {
    const { questionId, userAnswer, userId } = req.body;
    
    // On cherche la question dans notre base de données côté serveur
    const question = questions.find(q => q.id === parseInt(questionId));
    if (!question) return res.status(404).json({ message: 'Question introuvable' });

    // C'est le serveur qui décide si c'est vrai
    const isCorrect = question.answer === userAnswer;

    if (isCorrect && userId) {
      // On met à jour les points dans Firebase seulement si c'est juste
      await updateDoc(doc(db, 'users', userId), { 
        points: increment(question.points), 
        balance: increment(question.points) 
      });
    }

    // On renvoie le résultat au joueur
    res.json({ 
      correct: isCorrect, 
      correctAnswer: isCorrect ? null : question.answer, // On ne donne la réponse qu'après coup
      pointsEarned: isCorrect ? question.points : 0 
    });
  } catch (e) { 
    res.status(500).json({ message: 'Erreur: ' + e.message }); 
  }
});

// ── RÉPONSE ──
app.post('/api/quiz/answer', async (req, res) => {
  try {
    const { questionId, userAnswer, userId } = req.body;
    const question = questions.find(q => q.id === parseInt(questionId));
    if (!question) return res.status(404).json({ message: 'Question introuvable' });
    const isCorrect = question.answer === userAnswer;
    if (isCorrect && userId)
      await updateDoc(doc(db, 'users', userId), { points: increment(question.points), balance: increment(question.points) });
    res.json({ correct: isCorrect, correctAnswer: question.answer, pointsEarned: isCorrect ? question.points : 0, message: isCorrect ? `✅ Bonne réponse! +${question.points} pts` : `❌ Mauvaise réponse! Réponse: ${question.answer}` });
  } catch (e) { res.status(500).json({ message: 'Erreur: ' + e.message }); }
});

// ── CLASSEMENT ──
app.get('/api/leaderboard', async (req, res) => {
  try {
    const snap = await getDocs(query(collection(db, 'users'), orderBy('points', 'desc'), limit(10)));
    res.json(snap.docs.map(d => ({ name: d.data().name, points: d.data().points })));
  } catch (e) { res.status(500).json({ message: 'Erreur: ' + e.message }); }
});

// ── RETRAIT ──
app.post('/api/payment/withdraw', async (req, res) => {
  try {
    const { amount, paymentMethod, phoneNumber, userId } = req.body;
    if (amount < 2000) return res.status(400).json({ message: 'Minimum 2 000 FCFA' });
    const snap = await getDoc(doc(db, 'users', userId));
    if (!snap.exists()) return res.status(404).json({ message: 'Utilisateur introuvable' });
    const u = snap.data();
    if (u.balance < amount) return res.status(400).json({ message: `Solde insuffisant. Ton solde: ${u.balance} FCFA` });
    await updateDoc(doc(db, 'users', userId), { balance: u.balance - amount });
    await addDoc(collection(db, 'transactions'), { userId, amount, paymentMethod, phoneNumber, status: 'pending', createdAt: new Date().toISOString() });
    res.json({ message: `✅ Demande de ${amount} FCFA via ${paymentMethod} envoyée! Tu recevras ton argent sous 24h.` });
  } catch (e) { res.status(500).json({ message: 'Erreur: ' + e.message }); }
});

app.listen(3000, () => {
  console.log('');
  console.log('🔥 =====================================');
  console.log('🚀 BrainCash + Firebase démarré!');
  console.log('🌍 Adresse: http://localhost:3000');
  console.log('✅ Données sauvegardées dans Firebase!');
  console.log('🔥 =====================================');
  console.log('');
});
