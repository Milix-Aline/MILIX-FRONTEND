# Guide d'Installation - Milix Chatbot

## Installation Rapide

### 1. Prérequis
Assurez-vous d'avoir installé :
- **Node.js** (version 16+) : [https://nodejs.org/](https://nodejs.org/)
- **npm** (inclus avec Node.js) ou **yarn**

### 2. Téléchargement
```bash
# Cloner le repository ou télécharger les fichiers
# Puis naviguer dans le dossier
cd milix-frontend
```

### 3. Installation des dépendances
```bash
npm install
```

### 4. Configuration des images
Ajoutez vos images dans le dossier `public/assets/` :
- `Milix.jpg` - Avatar du chatbot (recommandé : 200x200px)
- `Asuna.jpg` - Image de fond du chat (recommandé : 1920x1080px)  
- `Connexion.jpg` - Image de fond de la page de connexion (recommandé : 1920x1080px)

### 5. Démarrage
```bash
npm start
```

L'application sera accessible sur : **http://localhost:3000**

## Structure des fichiers créés

```
milix-frontend/
├── package.json                  Dépendances et scripts
├── tailwind.config.js           Configuration Tailwind CSS  
├── postcss.config.js            Configuration PostCSS
├── .gitignore                   Fichiers à ignorer par Git
├── .env.example                 Variables d'environnement
├── README.md                    Documentation complète
├── INSTALLATION.md              Ce guide d'installation
│
├── public/
│   ├── index.html               Template HTML principal
│   └── assets/                  À créer - Ajoutez vos images ici
│       ├── Milix.jpg           Avatar du chatbot
│       ├── Asuna.jpg           Fond du chat
│       └── Connexion.jpg       Fond de la connexion
│
└── src/
    ├── index.js                Point d'entrée React
    ├── index.css              Styles globaux + Tailwind
    ├── App.jsx                Composant racine
    ├── App.css               Styles spécifiques App
    └── components/
        └── MilixChatbot.jsx   Composant principal du chat
```

## Commandes disponibles

```bash
# Démarrage en développement
npm start

# Build de production
npm run build

# Tests
npm test

# Analyse du bundle
npm run build && npx serve -s build
```

## 🛠 Personnalisation

### Couleurs et thème
Modifiez `tailwind.config.js` :
```javascript
colors: {
  primary: {
    purple: '#724ae8', // Votre couleur violette
    blue: '#667eea',   // Votre couleur bleue
  },
}
```

### Messages du bot
Dans `src/components/MilixChatbot.jsx`, trouvez le tableau `responses` et modifiez-le.

### Configuration avancée
Copiez `.env.example` vers `.env.local` pour les variables d'environnement.

## Test sur mobile

L'application est responsive. Pour tester :
1. Ouvrez les outils de développement (F12)
2. Activez le mode responsive
3. Testez sur différentes tailles d'écran

## Résolution des problèmes

### Erreur "Module not found"
```bash
rm -rf node_modules package-lock.json
npm install
```

### Problèmes de permissions (macOS/Linux)
```bash
sudo npm install
```

### Port déjà utilisé
L'application utilisera automatiquement un autre port (3001, 3002, etc.)

### Images ne s'affichent pas
Vérifiez que vos images sont bien dans `public/assets/` avec les noms exacts :
- Milix.jpg
- Asuna.jpg  
- Connexion.jpg

## Premiers pas

1. **Connexion** : Utilisez n'importe quel email/password pour vous connecter
2. **Test des fonctionnalités** :
   - Envoyez un message texte
   - Testez l'enregistrement vocal (autorisez le micro)
   - Testez l'upload d'image
   - Utilisez le clic droit sur un message pour répondre
   - Testez les emojis

## Intégration avec un backend

Pour connecter à une vraie API :
1. Modifiez les réponses automatiques dans `MilixChatbot.jsx`
2. Remplacez les appels `setTimeout` par des appels `fetch()` à votre API
3. Ajoutez la gestion d'erreurs réseau

## Support

Si vous rencontrez des problèmes :
1. Vérifiez que Node.js et npm sont bien installés
2. Assurez-vous que toutes les dépendances sont installées
3. Vérifiez la console du navigateur pour les erreurs
4. Testez sur un autre navigateur

---

**Félicitations !** Votre chatbot Milix est maintenant opérationnel !