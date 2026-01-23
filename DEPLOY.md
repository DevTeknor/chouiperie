# Guide de Déploiement Production - Chouiperie V1

Ce guide détaille les étapes pour déployer l'application sur votre serveur Linux (la box de votre cousin).

## 1. Prérequis Serveur

Assurez-vous que le serveur dispose de :
- **Docker** installé
- **Docker Compose** installé
- **Git** installé (pour cloner le repo, ou transférez les fichiers via SCP/FileZilla)

## 2. Configuration du Routeur (Box Internet)

D'après votre configuration actuelle :
- Port Externe **80** -> Port Interne **3000** (Serveur)

**⚠️ CRITIQUE : Pour le HTTPS, vous DEVEZ ajouter une règle supplémentaire :**
- **Port Interne : 443**
- **Port Externe : 443**
- **Protocole : TCP**
- **Équipement : serveur-chouiperie**

Sans cette règle sur le port 443, le certificat SSL (HTTPS) ne pourra pas être généré et l'accès sécurisé sera impossible.

## 3. Préparation des Fichiers

1. Transférez tout le dossier du projet sur le serveur.
2. Créez votre fichier de configuration de production :
   ```bash
   cp .env.prod.example .env.prod
   ```
3. **Modifiez le fichier `.env.prod`** :
   ```bash
   nano .env.prod
   ```
   - `DOMAIN_NAME` : Votre vrai nom de domaine (ex: `ma-famille.fr`). **Indispensable pour le HTTPS**.
   - `ACME_EMAIL` : Votre email pour les alertes de sécurité SSL.
   - `DB_PASSWORD` : Mettez un mot de passe fort.
   - `JWT_SECRET` : Générez une longue chaîne aléatoire.

## 4. Lancement de l'Application

Une fois configuré, lancez le déploiement avec cette commande :

```bash
docker-compose -f docker-compose.prod.yml --env-file .env.prod up -d --build
```

Cette commande va :
- Construire les images optimisées pour la production.
- Lancer la base de données, le backend, le frontend et le serveur web Caddy.
- Configurer automatiquement le HTTPS via Caddy (si le domaine pointe bien vers votre IP publique).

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
- Vérifiez que votre nom de domaine pointe bien vers l'adresse IP publique de la box (DNS A Record).
- Regardez les logs de caddy : `docker logs chouiperie-caddy`.
