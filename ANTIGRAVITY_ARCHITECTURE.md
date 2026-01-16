# Antigravity Architecture Review

Suite à votre demande, voici mon analyse complète de la structure du projet.
**Contraintes respectées** : Pas d'ORM, conservation des technologies actuelles (Next.js, Express, MySQL, SCSS).

---

## 1. Vue d'ensemble Globale

### Points Forts
*   **Séparation Claire** : Le découpage `/frontend` et `/backend` est sain et prépare bien l'avenir (app mobile).
*   **Technologies** : Stack moderne et robuste (Next.js 16, React 19, TypeScript sur le backend désormais).
*   **Simplicité** : Pas de "sur-ingénierie" inutile, le code est lisible.

### Points Faibles (Architecture)
*   **Couplage Frontend/Backend Faible** : Le frontend redéfinit ses propres types (`interface ImageData` dans `RecentImages.tsx`) au lieu d'utiliser ceux du backend. Si le backend change, le frontend casse silencieusement.
*   **Couches Backend Confuses** : Les "Services" actuels font du SQL direct. Dans une architecture propre, c'est le rôle des "Repositories". La logique métier (hachage mot de passe, validation complexe) se retrouve parfois "coincée" dans les Controllers.

---

## 2. Analyse & Recommandations Backend

### Structure Actuelle (MVC "Mélangé")
*   **Controllers** : Gèrent HTTP + Logique Métier (ex: `bcrypt.compare` dans `authController`).
*   **Services** : Gèrent le SQL (`SELECT * FROM...`).
*   **Conséquence** : Si demain vous voulez changer de BDD ou d'API, la logique métier est polluée.

### 🏗️ Ma Recommandation : Architecture 3-Tiers Strict
On ne change pas de techno, on range juste mieux les chaussettes.

1.  **Dossier `src/repositories` (Anciennement `services`)**
    *   **Rôle** : Parler à la BDD. C'est le SEUL endroit où on voit du SQL.
    *   *Action* : Renommer vos `services/*.ts` actuels en `repositories/*.ts`.
    *   *Exemple* : `userRepository.getUserByEmail(email)`

2.  **Dossier `src/services` (Nouveau)**
    *   **Rôle** : Logique métier pure. AUCUN SQL, AUCUN `req/res` Express.
    *   *Exemple* : `authService.login(email, password)`
    *   *Ce qu'il fait* :
        1. Appelle `userRepository.getUserByEmail(email)`.
        2. Vérifie le password (`bcrypt`).
        3. Génère les tokens (`jwt`).
        4. Renvoie les données utilisateur ou jette une erreur "Mauvais mot de passe".

3.  **Controllers**
    *   **Rôle** : Chef d'orchestre HTTP. Il est "bête".
    *   *Ce qu'il fait* :
        1. Lit `req.body`.
        2. Appelle `authService.login()`.
        3. Renvoie `res.json()` ou gère les cookies.

**Gain** : Votre code métier devient testable indépendamment d'Express et de la BDD.

---

## 3. Analyse & Recommandations Frontend

### Structure Actuelle
*   **Fetching local** : Les composants comme `RecentImages.tsx` font leurs propres `fetch('/api/...')`.
*   **Types dupliqués** : `interface ImageData` est redéfinie localement.

### 🏗️ Ma Recommandation : API Layer Typée
1.  **Dossier `src/api`**
    *   Créer des fichiers qui centralisent les appels : `auth.api.ts`, `images.api.ts`, etc.
    *   *Exemple* : `export const fetchRecentImages = (params) => fetch(...)`.

2.  **Partage de Types (Le "Trick" Antigravity)**
    *   Puisque nous sommes dans un "monorepo" de fait (dossiers côte à côte), nous pouvons faire en sorte que le Frontend **importe directement les types du Backend**.
    *   *Action* : Configurer le `tsconfig.json` du Frontend pour lire `../backend/src/types`.
    *   *Gain* : Si vous changez le champ `description` en `desc` dans la BDD/Backend, le Frontend ne compile plus (et vous voyez l'erreur AVANT de lancer l'app).

---

## 4. Analyse Base de Données

### Schéma (`init.sql`)
*   **Incohérence de nommage** :
    *   Tables plurielles (`users`, `posts`, `images`) 👍
    *   Table singulière (`tag`) 👎 -> Devrait être `tags`.
    *   Table liaison (`images_tags`) -> Correct, mais parfois on préfère `image_tags`.
    *   Clés étrangères : `images_tag_id` (dans `images_tags`) vs `image_id` (dans `images`). Essayez d'être constant (ex: `tag_id`).

### SQL Brut (Raw Queries)
*   Puisque vous refusez l'ORM (ce qui est un choix valide pour la perf/contrôle), vous devez être très rigoureux sur le typage de retours.
*   *Conseil* : J'ai déjà commencé à typer les retours (`db.query<User[]>`). Continuez scrupuleusement cette pratique.

---

## 5. Plan d'Action "Antigravity" Résumé

Si vous acceptez cette refonte structurelle, voici l'ordre de bataille :

1.  **Backend** : Renommer `services` -> `repositories`.
2.  **Backend** : Créer `services` pour extraire la logique (bcrypt/jwt/validation) des Controllers.
3.  **Cross-Project** : Configurer le partage de types (Backend -> Frontend).
4.  **Frontend** : Créer une couche `src/api` et nettoyer les composants pour qu'ils n'appellent que ces fonctions.
5.  **Database** : Harmoniser les noms de tables (migration SQL simple).

Je suis prêt à attaquer le **Point 1 & 2 (Refonte Backend en 3-Tiers)** si vous validez.
