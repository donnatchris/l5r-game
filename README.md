# L5R Game

Prototype de jeu Legend of the Five Rings en TypeScript, organisé en monorepo avec **pnpm workspaces** et **Turborepo**.

## Organisation

```text
apps/api/       API NestJS
apps/web/       Interface React avec Vite
packages/game/  Types et constantes du jeu (@l5r/game), en préparation
```

`pnpm-workspace.yaml` regroupe les applications et packages. L’installation des dépendances se fait à la racine. Les scripts racine délèguent à Turborepo, qui exécute les scripts correspondants de chaque workspace. Les builds suivent les dépendances entre packages et leurs sorties `dist/` sont mises en cache ; les serveurs de développement restent actifs sans cache.

## Démarrer

Prérequis : Node.js et pnpm **12.4.1** (version déclarée dans `package.json` ; environnement actuel sous Node.js 24).

```bash
pnpm install
pnpm dev
```

Cette commande lance les deux applications :

- **Web** : `http://localhost:5173` par défaut.
- **API** : `http://localhost:3001` par défaut. Elle charge `apps/api/.env`. Si tu changes le port de l’API, règle aussi `API_PROXY_TARGET` au lancement de Vite.

## PostgreSQL en développement

Avec Docker et Docker Compose installés, lancer la base depuis la racine :

```bash
docker compose -f docker-compose.dev.yml up -d --wait postgres
```

Le service utilise l’[image officielle PostgreSQL 19](https://hub.docker.com/_/postgres), un volume persistant `l5r_postgres_data` et un contrôle de disponibilité. Compose préfixe automatiquement le nom du volume avec celui du projet pour l’isoler des autres projets. Le port est accessible uniquement sur `127.0.0.1`.

- Base : `l5r` ; utilisateur : `l5r` ; mot de passe de développement : `l5r_dev`.
- URL de connexion depuis la machine hôte : `postgresql://l5r:l5r_dev@localhost:5432/l5r`.
- Si le port est occupé : `POSTGRES_PORT=5433 docker compose -f docker-compose.dev.yml up -d --wait postgres` (adapter aussi le port de l’URL).
- Arrêter avec `docker compose -f docker-compose.dev.yml down` : les données sont conservées. `docker compose -f docker-compose.dev.yml down -v` supprime les données locales.

## Authentification

Copie `apps/api/.env.example` vers `apps/api/.env` si ce fichier n’existe pas encore. Renseigne `DATABASE_URL` et `BETTER_AUTH_SECRET`. Tu peux générer le secret avec `openssl rand -base64 32`. Une fois PostgreSQL démarré, applique la migration avec `pnpm --filter api db:migrate`, puis lance `pnpm dev`.

- **Google** — Renseigne `GOOGLE_CLIENT_ID` et `GOOGLE_CLIENT_SECRET`. En local, déclare `http://localhost:5173/api/auth/callback/google` dans Google Cloud Console.
- **Discord** — Renseigne `DISCORD_CLIENT_ID` et `DISCORD_CLIENT_SECRET`. En local, déclare `http://localhost:5173/api/auth/callback/discord` dans le portail Discord. Le compte Discord doit avoir une adresse e-mail.
- **Resend** — Renseigne `RESEND_API_KEY` et `RESEND_FROM_EMAIL` avec une adresse d’expédition d’un domaine vérifié dans Resend. Le formulaire de mot de passe oublié devient disponible dès que les deux valeurs sont présentes.

Les boutons Google et Discord apparaissent quand le fournisseur est configuré. Un compte existant conserve sa méthode de connexion si un autre fournisseur présente la même adresse e-mail.

`BETTER_AUTH_URL` désigne l’origine publique qui sert `/api/auth` et détermine les URL de retour OAuth. En développement, Vite transmet `/api` à Nest. Si ton fichier `.env` utilise `http://localhost:3001`, déclare les URL de retour Google et Discord avec le port `3001` et garde `WEB_ORIGIN=http://localhost:5173`. En production, sers le frontend en HTTPS et fais suivre `/api` vers Nest sans modifier le chemin. Mets à jour les URL de retour dans Google et Discord avec l’origine publique.

## Comment fonctionnent les applications ?

**NestJS** : `apps/api/src/main.ts` démarre le serveur et charge `AppModule`. Le module déclare les contrôleurs, qui reçoivent les requêtes HTTP, et les services, injectés dans les contrôleurs pour porter la logique métier. Actuellement, `GET /` appelle `AppController`, puis `AppService`, et renvoie `Hello World!`. En développement, Nest surveille les fichiers et redémarre le serveur après modification.

**Vite + React** : `apps/web/src/main.tsx` monte l’application React dans la page HTML. L’accueil `/` et les formulaires d’authentification sont publics. Dans `apps/web/src/router.tsx`, les routes placées sous `RequireSession`, comme `/game/:gameId`, exigent une session. Les pages partagent `AppLayout`. Les composants sont dans `src/components/`, avec Tailwind CSS et des composants shadcn/Base UI. L’alias `@/` pointe vers `src/`. Vite sert le frontend avec rechargement à chaud et produit les fichiers statiques dans `apps/web/dist/` au build.

`packages/game/cards/cards.type.ts` contient les types des cartes. `@l5r/game` n’est pas encore déclaré comme dépendance des applications. Son export pointe vers `src/index.ts`, absent actuellement. Le fichier `index.ts` à la racine du package est vide.

## Commandes utiles

À exécuter depuis la racine :

| Commande | Rôle |
| --- | --- |
| `pnpm dev` | Lancer le frontend et l’API |
| `pnpm build` | Compiler l’API et construire le frontend dans leurs dossiers `dist/` |
| `pnpm lint` | Vérifier le code avec Oxlint côté API et ESLint côté web |
| `pnpm test` | Exécuter les tests Vitest de l’API ; aucun script de test côté web |
| `pnpm format` | Formater les sources avec Prettier |
| `pnpm --filter web dev` | Lancer uniquement Vite |
| `pnpm --filter api dev` | Lancer uniquement NestJS |
| `pnpm --filter api test:e2e` | Exécuter les tests HTTP de l’API |
