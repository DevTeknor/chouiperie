# Guide de Déploiement Production - Chouiperie V1

Ce guide détaille les étapes pour déployer l'application sur votre serveur Linux (la box de votre cousin).

## 1. Prérequis Serveur

Assurez-vous que le serveur dispose de :
- **Docker** installé
- **Docker Compose** installé
- **Git** installé (pour cloner le repo, ou transférez les fichiers via SCP/FileZilla)

## 2. Configuration du Routeur (Box Internet)

Pour votre IP statique **90.90.109.18** :

- **Port Externe 80** -> Port Interne **3000** (Serveur)
- **Port Externe 443** -> Port Interne **443** (Serveur) **(CRITIQUE POUR LE HTTPS)**

*Note : Le certificat SSL sera émis pour l'adresse IP. Il est possible que les navigateurs affichent un avertissement "Non sécurisé" si l'autorité de certification ne peut pas valider l'IP, mais le chiffrement sera actif.*

## 3. Préparation des Fichiers

1. Transférez le dossier du projet sur le serveur.
2. **Configurez votre fichier d'environnement** :
   Le fichier `.env.prod` est pré-configuré avec votre IP `90.90.109.18`.
   Éditez-le simplement pour changer les mots de passe :
   ```bash
   nano .env.prod
   ```

## 4. Lancement (Build sur Serveur)

**Question : Faut-il build en local avant ?**
**Réponse : NON.**
Le build doit se faire sur le serveur pour garantir la compatibilité (Linux) et utiliser la bonne architecture Docker. Vous envoyez simplement le code source (via git ou fichier), et docker-compose construit tout sur place.

Lancez le déploiement avec cette commande :

```bash
docker-compose -f docker-compose.prod.yml --env-file .env.prod up -d --build
```

Cette commande va :
- Construire les images optimisées pour la production.
- Lancer la base de données, le backend, le frontend et le serveur web Caddy.
- Configurer automatiquement le HTTPS pour l'IP (via Caddy).

## 5. Vérification et Maintenance

- **Vérifier les conteneurs** :
  ```bash
  docker-compose -f docker-compose.prod.yml ps
  ```

- **Voir les logs (en cas de problème)** :
  ```bash
  docker-compose -f docker-compose.prod.yml logs -f
  ```
  *(Regardez spécifiquement les logs de `caddy` pour voir si le certificat SSL est bien généré).*

- **Mettre à jour l'application** :
  ```bash
  git pull origin main
  docker-compose -f docker-compose.prod.yml --env-file .env.prod up -d --build
  ```

## Dépannage Courant

**Erreur SSL / HTTPS ne marche pas :**
- Vérifiez que le port 443 est bien ouvert et redirigé sur votre box.
- Regardez les logs de caddy : `docker logs chouiperie-caddy`.
