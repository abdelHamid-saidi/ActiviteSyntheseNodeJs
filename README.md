# Activité Synthèse — API Snack (Node.js)

API Node.js / Express / Prisma permettant à un utilisateur de gérer le stock de produits d'un snack.

## Prérequis

- [Node.js](https://nodejs.org/) (v18+)
- [MariaDB](https://mariadb.org/) ou MySQL en local
- [Prisma CLI](https://www.prisma.io/) (via les dépendances du projet)

## Installation

```bash
npm install
cp .env.example .env
```

Renseigner ensuite les variables dans `.env`, puis initialiser la base :

```bash
npx prisma generate
npx prisma db push
```

## Variables d'environnement

| Variable | Description |
| --- | --- |
| `PORT` | Port d'écoute du serveur (ex: `3000`) |
| `DATABASE_URL` | Chaîne de connexion MariaDB/MySQL |
| `TOKEN_SECRET` | Secret utilisé pour signer les JWT |
| `JWT_EXPIRATION` | Durée de validité du token (en secondes) |

Exemple :

```env
PORT=3000
DATABASE_URL=mysql://root:password@127.0.0.1:3306/activite_synthese
TOKEN_SECRET=change_me_to_a_long_random_secret
JWT_EXPIRATION=86400
```

## Lancement

```bash
npm run dev
```

L'API est disponible sur `http://localhost:3000/api`.  
La documentation Swagger est disponible sur `http://localhost:3000/api-docs`.

## Données de test (seed)

Un script de seed est disponible dans `prisma/seed.ts`.

Comptes après seed :

| Email | Mot de passe |
| --- | --- |
| `jean@snack-etoile.fr` | `password123` |
| `marie@snack-soleil.fr` | `password123` |

## Authentification

Toutes les routes `/api/products` nécessitent le header :

```http
Authorization: Bearer <accessToken>
```

## Routes

### Auth

| Méthode | Route | Description |
| --- | --- | --- |
| `POST` | `/api/auth/signup` | Inscription |
| `POST` | `/api/auth/login` | Connexion |

### Produits

| Méthode | Route | Middlewares | Description |
| --- | --- | --- | --- |
| `GET` | `/api/products` | auth | Lister ses produits |
| `GET` | `/api/products/:id` | auth, checkProductAccess | Voir un produit |
| `POST` | `/api/products` | auth, validateProductCreate | Créer un produit |
| `PUT` | `/api/products/:id` | auth, checkProductAccess, validateProductUpdate | Modifier un produit |
| `DELETE` | `/api/products/:id` | auth, checkProductAccess | Supprimer un produit |

## Validations produits

- `name` : chaîne obligatoire, entre **3** et **40** caractères
- `quantity` : entier obligatoire, **≥ 0**

## HATEOAS

Chaque produit renvoyé par l'API inclut des liens :

- `self` (`GET`)
- `update` (`PUT`)
- `delete` (`DELETE`)

## Structure

```text
ActiviteSyntheseNodeJs/
├── app.js
├── server.js
├── package.json
├── swagger.json
├── .env.example
├── prisma/
│   ├── schema.prisma
│   └── seed.ts
└── app/
    ├── controllers/
    ├── middlewares/
    └── routes/
```

La logique applicative (`app.js`) est séparée de la logique serveur (`server.js`).

## Modèles Prisma

### User

- `id`, `email` (unique), `password`, `createdAt`, `updatedAt`
- Relation : un utilisateur possède plusieurs produits

### Product

- `id`, `name`, `quantity`, `userId`, `createdAt`, `updatedAt`
- Suppression en cascade si l'utilisateur est supprimé
