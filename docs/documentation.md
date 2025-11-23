# Axiom Prompt Architect - Documentation

## Description du Projet

Axiom Prompt Architect est une application web conçue pour aider les utilisateurs à créer des prompts plus efficaces pour les grands modèles linguistiques (LLM). L'application analyse les prompts bruts soumis par l'utilisateur et les améliore en appliquant la méthodologie Axiom, un ensemble de 10 règles fondamentales pour le Prompt Engineering.

## Fonctionnalités Principales

1. **Analyse de Prompt** : L'application utilise l'API Gemini pour analyser les prompts soumis par l'utilisateur.
2. **Amélioration Automatique** : Les prompts sont réécrits selon la méthodologie Axiom pour maximiser leur efficacité.
3. **Scoring Détaillé** : Chaque prompt est évalué sur 100 points selon 12 critères spécifiques.
4. **Interface Intuitive** : Une interface utilisateur moderne qui permet de saisir facilement les prompts et de visualiser les résultats.

## Méthodologie Axiom

L'application applique rigoureusement les 10 règles d'or du Prompt Engineering :

1. **Clarté Absolue** : Éliminer tout flou ou ambiguïté
2. **Contexte Avant Tout** : Définir clairement qui, pour qui, et dans quel cadre
3. **Donner des Exemples** : Fournir des exemples concrets pour guider l'IA
4. **Structurer la Demande** : Organiser le prompt avec des titres, étapes et listes
5. **Définir le Format Final** : Spécifier le format attendu (JSON, Markdown, etc.)
6. **Imposer Ton & Personnalité** : Définir le style et le ton appropriés
7. **Fixer les Limites** : Établir clairement ce que l'IA ne doit pas faire
8. **Objectif Final** : Définir clairement l'objectif de la réponse
9. **Contraintes Fortes** : Imposer des limites de longueur et de style
10. **Auto-évaluation** : Demander à l'IA de vérifier sa propre réponse

## Installation et Configuration

### Prérequis

- Node.js (version recommandée : 16.x ou supérieure)
- Une clé API Gemini

### Étapes d'Installation

1. Cloner le dépôt ou télécharger le code source
2. Installer les dépendances :
   ```
   npm install
   ```
3. Configurer la clé API Gemini :
   - Créer un fichier `.env.local` à la racine du projet
   - Ajouter la variable `GEMINI_API_KEY` avec votre clé API :
     ```
     GEMINI_API_KEY=votre_clé_api_gemini
     ```

### Lancement de l'Application

Pour lancer l'application en mode développement :
```
npm run dev
```

Pour construire l'application pour la production :
```
npm run build
```

Pour prévisualiser la version de production :
```
npm run preview
```

## Structure du Projet

```
├── components/
│   ├── AnalysisView.tsx      # Composant pour afficher les résultats d'analyse
│   ├── PromptEditor.tsx      # Éditeur de prompt avec bouton d'optimisation
│   └── ScoreGauge.tsx        # Affichage graphique du score
├── services/
│   └── geminiService.ts      # Service d'intégration avec l'API Gemini
├── App.tsx                   # Composant principal de l'application
├── index.tsx                 # Point d'entrée de l'application
├── types.ts                  # Définitions des types TypeScript
└── vite.config.ts            # Configuration de l'outil de build Vite
```

## Utilisation

1. Saisissez votre prompt brut dans la zone de texte de gauche
2. Cliquez sur le bouton "OPTIMISER (AXIOM)" ou utilisez Ctrl+Entrée
3. L'application analysera votre prompt et affichera :
   - Un score global sur 100
   - Des scores détaillés pour chaque critère
   - Une version améliorée du prompt
   - Une explication des améliorations apportées

## Technologies Utilisées

- **React** : Bibliothèque JavaScript pour la construction de l'interface utilisateur
- **TypeScript** : Superset typé de JavaScript pour un développement plus sûr
- **Vite** : Outil de build rapide pour les applications web modernes
- **Tailwind CSS** : Framework CSS utilitaire pour un design moderne
- **Lucide React** : Ensemble d'icônes React léger et personnalisable
- **Google Gemini API** : API d'intelligence artificielle pour l'analyse et l'amélioration des prompts

## Configuration de l'API

L'application nécessite une clé API Gemini pour fonctionner. Vous pouvez obtenir une clé gratuite sur le site officiel de Google AI Studio.

## Contribution

Les contributions sont les bienvenues ! Si vous souhaitez améliorer l'application :

1. Forker le dépôt
2. Créer une branche pour votre fonctionnalité (`git checkout -b feature/ma-fonctionnalité`)
3. Commiter vos modifications (`git commit -am 'Ajout d'une nouvelle fonctionnalité'`)
4. Pusher vers la branche (`git push origin feature/ma-fonctionnalité`)
5. Créer une nouvelle Pull Request

## Licence

Ce projet est sous licence MIT. Voir le fichier LICENSE pour plus d'informations.

## Support

Pour toute question ou problème, veuillez créer une issue sur le dépôt GitHub du projet.