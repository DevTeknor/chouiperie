# Déploiement HTTPS (prod + local)

## 1) Serveur (prod)
1. Installe Nginx et Certbot (ex. Debian/Ubuntu) :
   ```bash
   sudo apt update
   sudo apt install nginx certbot python3-certbot-nginx
   ```
2. Crée un vhost Nginx dans `/etc/nginx/sites-available/chouiperie` (exemple) :
   ```nginx
   server {
       listen 80;
       server_name 90.90.109.18; # remplace par ton domaine si tu en as un
       return 301 https://$host$request_uri;
   }

   server {
       listen 443 ssl http2;
       server_name 90.90.109.18; # ou ton domaine

       ssl_certificate     /etc/letsencrypt/live/90.90.109.18/fullchain.pem;
       ssl_certificate_key /etc/letsencrypt/live/90.90.109.18/privkey.pem;
       include             /etc/letsencrypt/options-ssl-nginx.conf;
       ssl_dhparam         /etc/letsencrypt/ssl-dhparams.pem;

       location / {
           proxy_pass http://127.0.0.1:3000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }

       location /api/ {
           proxy_pass http://127.0.0.1:4090;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
           proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
           proxy_set_header X-Forwarded-Proto $scheme;
       }

       # Optionnel: servir les uploads directement
       # location /uploads/ {
       #     alias /path/to/chouiperie/backend/uploads/;
       #     add_header Access-Control-Allow-Origin https://90.90.109.18;
       #     add_header Access-Control-Allow-Credentials true;
       # }
   }
   ```
   Active-le : `sudo ln -s /etc/nginx/sites-available/chouiperie /etc/nginx/sites-enabled/` puis `sudo nginx -t && sudo systemctl reload nginx`.

3. Certificat Let’s Encrypt (nécessite un domaine pointant vers le serveur ; certbot en IP seule n’est pas supporté) :
   ```bash
   sudo certbot --nginx -d ton-domaine
   # ou avec l'IP si tu utilises un cert auto-signé (non recommandé côté navigateur)
   ```
   Le renouvellement automatique est installé par certbot (`systemctl status certbot.timer`).

4. Lancer les apps :
   - Backend : `NODE_ENV=production PORT=4090 npm start` dans `backend/` (via pm2 ou systemd de préférence).
   - Frontend : `NODE_ENV=production npm run build && npm run start` dans `frontend/` (sur port 3000).

## 2) Local dev (HTTP)
- Reste en HTTP simple pour le dev : `frontend/.env.local` pointe sur `http://localhost:5000` (API locale).
- Lance le backend en dev sur 5000 (`npm run dev` ou `NODE_ENV=development npm start` selon ta config).
- Lance le front en dev (`npm run dev`) sur 3000. Pas besoin de cert local ni de mkcert.

## 3) Dépendances npm
- Pas d’install npm spécifique pour HTTPS. Certbot/nginx se gèrent côté serveur, mkcert côté poste de dev.
