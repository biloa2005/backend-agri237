# API Marketplace Agricole

API REST de marketplace agricole construite avec Express, TypeScript, Prisma et PostgreSQL. Elle permet de publier des produits agricoles, de gérer les comptes et les finances, et d'échanger avec les autres utilisateurs.

## Fonctionnalités

- Inscription, connexion par JWT et connexion Google OAuth.
- Gestion des profils et réinitialisation de mot de passe par e-mail.
- Consultation et gestion des annonces, avec téléversement facultatif de photos.
- Gestion des catégories, réservée aux administrateurs pour les modifications.
- Avis sur les agriculteurs.
- Conversations et messages avec téléversement facultatif d'images.
- Suivi des dépenses, recettes et bilan financier personnel.
- Sessions de chatbot agricole et financier avec Google Gemini.
- Documentation interactive OpenAPI/Swagger.

## Technologies

- Node.js 24 et TypeScript
- Express 5
- PostgreSQL 17
- Prisma 7 avec l'adaptateur PostgreSQL
- JWT, Google OAuth, Nodemailer et Google Gemini
- Docker Compose pour le développement local

## Prérequis

- Docker et Docker Compose, ou Node.js 24 et un serveur PostgreSQL accessible.
- Des identifiants Google OAuth et SMTP. Ils sont actuellement exigés au démarrage par la configuration de l'application, même si les fonctionnalités correspondantes ne sont pas utilisées.
- Une clé Google Gemini est facultative; elle est nécessaire pour utiliser le chatbot.

## Démarrage avec Docker Compose

À la racine du dépôt, créez un fichier `.env` avec les variables suivantes. Remplacez les valeurs d'exemple et utilisez un mot de passe compatible avec une URL PostgreSQL (encodez les caractères spéciaux dans `DATABASE_URL`).

```dotenv
NODE_ENV=development
POSTGRES_USER=agri
POSTGRES_PASSWORD=change-me
POSTGRES_DB=agri
DB_PORT=5432
API_PORT=3000

DATABASE_URL=postgresql://agri:change-me@db:5432/agri?schema=public
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
ADMIN_EMAIL=admin@gmail.com
ADMIN_PASSWORD=replace-with-a-strong-password

CORS_ORIGIN=http://localhost:5173,http://127.0.0.1:5173
FRONTEND_URL=http://localhost:5173

GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret
GOOGLE_CALLBACK_URL=http://localhost:3000/api/auth/google/callback

SMTP_PASS=your-smtp-password
SMTP_HOST=smtp.resend.com
SMTP_PORT=465
SMTP_SECURE=true
SMTP_USER=resend
MAIL_FROM="Support <onboarding@resend.dev>"

CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret

GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
```

Lancez les services depuis la racine du dépôt :

```bash
docker compose up --build
```

L'API est disponible sur `http://localhost:3000`. Compose démarre PostgreSQL, attend que sa vérification de santé réussisse, génère le client Prisma puis lance l'API en mode développement. Les données PostgreSQL sont conservées dans le volume `postgres_data`.

## Démarrage de l'API sans Docker

Démarrez d'abord PostgreSQL et configurez les variables d'environnement dans `express-api/.env`. Pour une base locale, utilisez `localhost` dans `DATABASE_URL` plutôt que le nom de service Docker `db`.

```bash
cd express-api
npm install
npx prisma generate
npm run dev
```

Pour compiler et démarrer la version compilée :

```bash
npm run build
npm start
```

## Variables d'environnement

| Variable | Obligatoire | Description |
| --- | --- | --- |
| `DATABASE_URL` | Oui | URL PostgreSQL. Dans Compose, l'hôte est `db`; hors Docker, utilisez l'hôte de votre base. |
| `JWT_SECRET` | Oui | Secret utilisé pour signer les jetons JWT. Choisissez une valeur aléatoire et gardez-la privée. |
| `ADMIN_EMAIL` | Oui | Adresse e-mail du compte administrateur initial. |
| `ADMIN_PASSWORD` | Oui | Mot de passe du compte administrateur initial; choisissez un secret robuste hors développement. |
| `GOOGLE_CLIENT_ID` | Oui | Identifiant du client Google OAuth. |
| `GOOGLE_CLIENT_SECRET` | Oui | Secret du client Google OAuth. |
| `SMTP_PASS` | Oui | Mot de passe SMTP utilisé pour les e-mails de réinitialisation. |
| `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET` | Requis pour les images | Identifiants Cloudinary utilisés par le backend pour stocker les photos d'annonces et les images de messages. |
| `JWT_EXPIRES_IN` | Non | Durée de validité du JWT; valeur par défaut : `7d`. |
| `GOOGLE_CALLBACK_URL` | Non | URL de retour OAuth; valeur locale par défaut : `http://localhost:3000/api/auth/google/callback`. Elle doit aussi être autorisée dans la configuration Google. |
| `CORS_ORIGIN` | Non | Origines frontend autorisées, séparées par des virgules. |
| `FRONTEND_URL` | Non | URL du frontend, utilisée notamment par les liens de réinitialisation. |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER` | Non | Paramètres SMTP; valeurs par défaut prévues pour Resend. |
| `MAIL_FROM` | Non | Adresse d'expédition des e-mails. |
| `GEMINI_API_KEY` | Non | Clé d'accès à Gemini; requise pour le chatbot. |
| `GEMINI_MODEL` | Non | Modèle Gemini; valeur par défaut : `gemini-2.5-flash`. |
| `PORT` | Non | Port d'écoute fourni par l'hébergeur; valeur par défaut : `3000`. |

Pour Docker Compose, `POSTGRES_USER`, `POSTGRES_PASSWORD`, `POSTGRES_DB`, `DB_PORT` et `API_PORT` servent à configurer PostgreSQL et les ports exposés localement.

## Routes principales

Les routes qui nécessitent une session attendent un jeton dans l'en-tête `Authorization: Bearer <token>`.

| Préfixe | Usage |
| --- | --- |
| `/api/auth` | Inscription, connexion, profil courant et OAuth Google. |
| `/api/password-reset` | Demande et validation de réinitialisation du mot de passe. |
| `/api/profile` | Lecture et mise à jour du profil courant. |
| `/api/annonces` | Consultation publique et gestion authentifiée des annonces. |
| `/api/categories` | Consultation publique; gestion réservée aux administrateurs. |
| `/api/avis` | Consultation et gestion des avis. |
| `/api/conversations` | Conversations et messages authentifiés. |
| `/api/finances` | Dépenses, recettes et bilan de l'utilisateur authentifié. |
| `/api/chatbot` | Sessions et messages du chatbot, avec authentification. |

Exemple de connexion :

```bash
curl -X POST http://localhost:3000/api/auth/login \
	-H 'Content-Type: application/json' \
	-d '{"email":"utilisateur@example.com","motDePasse":"votre-mot-de-passe"}'
```

La réponse contient le jeton à transmettre aux routes authentifiées. La documentation détaillée est disponible sur [`http://localhost:3000/api-docs`](http://localhost:3000/api-docs). `GET /` renvoie un statut de santé minimal (`{"status":"ok"}`).

## Déploiement Back4App

Configurez le service pour construire depuis le dossier `express-api` et utiliser son `Dockerfile` principal. N'imposez pas `npm run dev` comme commande de démarrage : le Dockerfile génère Prisma, compile TypeScript, puis lance `npm start` après la synchronisation du schéma.

Déclarez dans les variables du service au minimum `DATABASE_URL`, `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET` et `SMTP_PASS`. Configurez aussi les paramètres optionnels nécessaires à votre frontend, OAuth, SMTP et Gemini. La base PostgreSQL doit être accessible depuis le conteneur et accepter les connexions avec les identifiants fournis.

Au premier démarrage, l'API crée un administrateur avec les identifiants `ADMIN_EMAIL` et `ADMIN_PASSWORD` si aucun compte administrateur n'existe. Le mot de passe est stocké sous forme de hash Argon2id. Si l'adresse configurée appartient déjà à un compte non administrateur, le démarrage échoue explicitement au lieu de promouvoir ce compte.

Au démarrage, `npx prisma db push` synchronise le schéma avec la base, sans option autorisant la suppression de données. Cette étape échouera si la base est inaccessible ou si une évolution du schéma nécessite une opération destructive; examinez alors le changement de schéma avant de le déployer. Le serveur écoute sur le port fourni par `PORT`, ou sur `3000` par défaut.
