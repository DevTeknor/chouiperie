# Chouiperie – Backend

**Prérequis**

-   Node.js (v18 ou +)
-   MariaDB / MySQL
-   npm ou yarn

---

## Installation

1. **Cloner le dépôt**

    ```bash
    git clone https://github.com/DevTeknor/chouiperie
    ```

2. **Se placer dans le dossier backend**

    ```bash
    cd backend
    ```

3. **Installer les dépendances**

    ```bash
    npm i
    ```

    Ou

    ```bash
    npm install
    ```

## Lancement

1. **Dans le dossier backend**

    ```bash
    npm run dev
    ```

## Endpoints

**Corps JSON attendu :**

### POST /api/auth/login

Authentifie et renvoie un cookie HttpOnly token.

```json
{
    "email": "utilisateur@example.com",
    "password": "MotDePasse"
}
```

### POST /api/auth/logout

Supprime le cookie et déconnecte l’utilisateur.

### GET /api/users/me

Renvoie le profil de l’utilisateur authentifié (requiert JWT).

### POST /api/images/upload

Upload d’une image (multipart/form-data: file, description).

```json
{
    "description": "utilisateur@example.com"
}
```

### GET /api/images/recent

Liste des 10 dernières images (URL + description).

### GET /api/images/:id

Posts (JWT requis)

```json
{
    "image_id": "idValide"
}
```

### POST /api/posts/create

Crée un post (title, content).

```json
{
    "title": "Titre du post",
    "content": "Contenu du post"
}
```

### GET /api/posts/all

Récupère tous les posts.

### GET /api/posts/recent

Récupère les 10 derniers posts.

### GET /api/posts/:id

Détail d’un post.

```json
{
    "post_id": "idValide"
}
```

### PUT /api/posts/:id

Met à jour un post (title, content).

```json
{
    "title": "Titre du post",
    "content": "Contenu du post"
}
```

### DELETE /api/posts/:id

Supprime un post.

```json
{
    "post_id": "idValide"
}
```

### POST /api/ag/upload

Upload d’un rapport AG.

File

### GET /api/ag/all

Liste tous les rapports.

### GET /api/ag/:id

Détail d’un rapport.

```json
{
    "report_id": "idValide"
}
```

### DELETE /api/ag/:id

Supprime un rapport.

```json
{
    "report_id": "idValide"
}
```
