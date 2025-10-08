# Milix Chatbot Frontend

Une application de chat moderne et professionnelle développée avec React et Tailwind CSS, intégrant toutes les fonctionnalités d'un chatbot intelligent avec support multimédia.

## Fonctionnalités

### Authentification
- Interface de connexion avec design glassmorphism
- Validation des champs email/password
- Option "Se souvenir de moi"
- Gestion de l'affichage/masquage du mot de passe

### Chat Interactif
- Interface moderne style WhatsApp
- Messages avec timestamps
- Système de réponse aux messages (reply)
- Menu contextuel (clic droit sur les messages)
- Animations fluides et transitions

### Fonctionnalités Multimédia
- **Enregistrement vocal** : Capture audio avec timer
- **Enregistrement vidéo** : Capture vidéo avec preview en temps réel
- **Upload de fichiers** : Support images, vidéos, audio, documents
- **Panneau d'emojis** : Large sélection organisée par catégories

### Gestion de l'Historique
- Sauvegarde automatique des sessions
- Panneau d'historique avec recherche
- Restauration des conversations précédentes
- Suppression sélective ou totale

### Design Moderne
- Interface glassmorphism avec effets de flou
- Dégradés et animations CSS
- Design responsive (mobile-first)
- Thème sombre avec accents violets/bleus
- Micro-interactions et feedbacks visuels

## Installation

### Prérequis
- Node.js (version 16 ou supérieure)
- npm ou yarn

### Installation des dépendances
```bash
npm install
```

### Démarrage en mode développement
```bash
npm start
```

L'application sera accessible sur `http://localhost:3000`

### Build de production
```bash
npm run build
```

## Structure du projet

```
milix-frontend/
├── src/
│   ├── components/
│   │   └── MilixChatbot.jsx      # Composant principal
│   ├── App.jsx                   # Composant racine
│   ├── App.css                   # Styles spécifiques
│   ├── index.js                  # Point d'entrée
│   └── index.css                 # Styles globaux + Tailwind
├── public/
│   ├── index.html                # Template HTML
│   └── assets/                   # Images et ressources
│       ├── Milix.jpg            # Avatar du chatbot
│       ├── Asuna.jpg            # Image de fond chat
│       └── Connexion.jpg        # Image de fond login
├── tailwind.config.js            # Configuration Tailwind
├── postcss.config.js             # Configuration PostCSS
├── package.json                  # Dépendances et scripts
└── README.md                     # Documentation
```

## Technologies utilisées

- **React 18** : Framework frontend
- **Tailwind CSS 3** : Framework CSS utilitaire
- **Lucide React** : Icônes modernes
- **HTML5 APIs** : MediaRecorder, getUserMedia
- **CSS3** : Animations, transitions, glassmorphism

## Fonctionnalités détaillées

### Interface de connexion
- Champs email et password avec validation
- Toggle de visibilité du mot de passe
- Checkbox "Se souvenir de moi"
- Lien mot de passe oublié
- Design glassmorphism avec fond personnalisé

### Chat principal
- Zone de messages avec scroll automatique
- Bulles de messages style WhatsApp
- Timestamps pour chaque message
- Statut en ligne du bot
- Avatar personnalisé avec indicateur de statut

### Système de réponses
- Clic droit sur un message pour répondre
- Aperçu de la réponse au-dessus du champ de saisie
- Citation du message original dans la réponse
- Possibilité d'annuler la réponse

### Enregistrements
- **Audio** : Enregistrement avec timer, aperçu et contrôles
- **Vidéo** : Preview en temps réel, limite de 30 secondes
- Gestion des permissions navigateur
- Nettoyage automatique des ressources

### Upload de fichiers
- Drag & drop support
- Prévisualisation des images
- Lecteurs intégrés pour audio/vidéo
- Limite de taille (10MB)
- Types supportés : images, vidéos, audio, documents

## Utilisation

1. **Connexion** : Entrez vos identifiants (email/password requis)
2. **Chat** : Tapez vos messages ou utilisez les boutons d'actions
3. **Multimédia** : Utilisez les boutons pour enregistrer ou uploader
4. **Emojis** : Cliquez sur le bouton smiley pour ouvrir le panneau
5. **Réponses** : Clic droit sur un message pour répondre
6. **Historique** : Bouton historique pour voir les conversations passées

## Configuration

### Personnalisation des couleurs
Modifiez le fichier `tailwind.config.js` pour changer les couleurs :

```javascript
colors: {
  primary: {
    purple: '#724ae8', // Couleur primaire violette
    blue: '#667eea',   // Couleur primaire bleue
  },
}
```

### Images personnalisées
Remplacez les images dans `public/assets/` :
- `Milix.jpg` : Avatar du chatbot
- `Asuna.jpg` : Fond de l'interface chat  
- `Connexion.jpg` : Fond de la page de connexion

### Réponses du bot
Modifiez le tableau `responses` dans `MilixChatbot.jsx` pour personnaliser les réponses automatiques.

## Scripts disponibles

- `npm start` : Démarrage en mode développement
- `npm run build` : Build de production
- `npm test` : Lancement des tests
- `npm run eject` : Éjection de la configuration React

## Déploiement

### Netlify / Vercel
1. Build du projet : `npm run build`
2. Upload du dossier `build/`
3. Configuration des redirections pour SPA

### Serveur traditionnel
1. Build : `npm run build`
2. Copier le contenu de `build/` vers le serveur web
3. Configurer le serveur pour les routes React

## Évolutions futures

- [ ] Intégration API backend réelle
- [ ] Support des salles de chat multiples
- [ ] Notifications push
- [ ] Mode hors-ligne
- [ ] Thèmes personnalisables
- [ ] Support des messages programmés
- [ ] Chiffrement des messages
- [ ] Export des conversations

## Licence

Ce projet est sous licence ENSPY/CENADI au Cameroun pour le stage.

## Auteur

Développé par Aline Miliguia pour Milix Chatbot

---

**Note** : Cette application est prête pour la production et peut être facilement intégrée avec un backend pour une véritable fonctionnalité IA.