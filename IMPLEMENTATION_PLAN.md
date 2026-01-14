# Plan de Modernisation : Page de Connexion (Tentative 3 - Light)

**Direction :** Moderne, Lumineux, Épuré ("Clean SaaS").

## Objectif
Créer une interface de connexion qui respire la modernité par la clarté et la simplicité, à l'opposé du thème sombre précédent.

### Direction Artistique : "Luminous Glass"
- **Palette** :
    - **Fond** : Blanc ou Gris très clair (`#F8FAFC`).
    - **Surface** : Blanc pur avec ombre douce.
    - **Accent** : Une couleur vibrante mais unique pour les boutons (ex: un Bleu "Inter" `#3B82F6` ou un Corail moderne `#F43F5E` si on veut un clin d'œil au passé).
- **Style** :
    - Beaucoup d'espace blanc (Whitespace).
    - Typographie noire/gris foncé très contrastée (`Nunito` ou `Inter`).
    - Bordures fines et subtiles (`1px solid #E2E8F0`).

## Stratégie d'Implémentation (Agent Frontend)

1.  **Nettoyage** : S'assurer que les traces du thème sombre sont parties.
2.  **Mise en place "Light"** :
    - Configurer `globals.scss` avec des variables pour un thème clair.
    - Utiliser des ombres portées douces (`box-shadow`) pour donner de la profondeur sans assombrir.
3.  **Refonte Page** :
    - Centrer le formulaire sur fond clair.
    - Garder la structure "Card" mais en version "Light".

**Aucun changement Backend n'est requis.**
