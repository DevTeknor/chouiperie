# Audit Architecture & Plan Antigravity

## 1. État des Lieux Actuel

Le projet est correctement divisé en deux entités distinctes, respectant la séparation Frontend/Backend demandée.

### 🟢 Frontend (`/frontend`)
- **Stack** : Next.js 16 (App Router), React 19, TypeScript.
- **Qualité** : Moderne, typage statique présent, structure claire (`src/app`, `src/components`).
- **Styles** : SASS Modules (SCSS).
- **Statut** : ✅ Conforme aux standards modernes "Antigravity".

### 🟠 Backend (`/backend`)
- **Stack** : Node.js, Express, MySQL (mysql2).
- **Langage** : JavaScript (CommonJS).
- **Structure** : MVC Classique (`controllers`, `services`, `routes`).
- **Statut** : ⚠️ Fonctionnel mais **non optimal** pour un développement assisté par IA.
    - **Manque de Typage** : En JavaScript pur, l'agent doit "deviner" la structure des objets (ex: `req.user`, résultats SQL). Cela augmente les risques d'hallucinations ou d'erreurs de champs.
    - **Requêtes SQL Brutes** : Les chaînes de caractères SQL dans `services/` sont sujettes aux erreurs de syntaxe et difficiles à maintenir sans validation.

## 2. Recommandations "Antigravity"

Pour me permettre de travailler avec une précision chirurgicale (et éviter les "conflits de méthode"), voici l'évolution architecturale que je préconise :

### 🚀 Priorité 1 : Migration du Backend vers TypeScript
C'est le point crucial. Passer le Backend en TypeScript permet :
1.  **Contrat d'Interface Unique** : Définir exactement ce qu'est un `User` ou une `Image` et partager cette "vérité" (mentalement ou via fichiers) avec le Frontend.
2.  **Sécurité** : Plus d'erreurs "Cannot read property of undefined" au runtime.
3.  **Vitesse de Dév AI** : Je peux lire les interfaces et générer du code 100% compatible du premier coup.

### 💎 Priorité 2 : Adoption d'un ORM (Prisma)
Remplacer `mysql2` + requêtes brutes par **Prisma ORM**.
- **Pourquoi ?** Prisma génère automatiquement les types TypeScript à partir de votre DB (`init.sql`).
- **Avantage** : Je n'ai plus besoin de deviner vos colonnes SQL, elles sont autocomplétées.
- **Séparation** : Cela reste compatible avec votre structure actuelle.

### 📂 Priorité 3 : Structure des Dossiers
Pas de changement majeur nécessaire, la séparation `/frontend` et `/backend` est saine.
- Je suggère d'ajouter un fichier `backend/tsconfig.json` dès maintenant pour préparer le terrain (même en gardant JS pour l'instant).

## 3. Plan d'Action Proposé

Si vous validez ce plan, voici comment je procéderai étape par étape, sans casser votre méthode de travail actuelle :

1.  **Configuration Backend** : Initialisation de TypeScript (`tsconfig.json`) configuré pour tolérer le JS existant (`allowJs: true`).
2.  **Migration Progressive** : Conversion fichier par fichier `.js` -> `.ts` en commençant par les modèles de données.
3.  **Standardisation** : Création de types partagés pour les réponses API (uniformiser les `res.json`).

Je suis prêt à lancer la **Phase 1 (Config TypeScript Backend)** dès maintenant si vous le souhaitez. Cela ne cassera pas votre code actuel.
