# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commandes

Le projet est un monorepo pnpm (`pnpm-workspace.yaml`). Le package `server` n'est pas encore activé dans le workspace (dossier `server/` vide, ne contient qu'un `.gitkeep`) — seul `client` est actif.

Depuis la racine :
- `pnpm dev` — lance le serveur de dev Vite (proxy `/api` vers `http://localhost:5000`)
- `pnpm build` — build de tous les packages du workspace
- `pnpm lint` — lint client (`tsc --noEmit`) + eslint racine
- `pnpm lint:eslint` — eslint seul
- `pnpm test` — tests client (vitest run)
- `pnpm test:watch` — tests en mode watch
- `pnpm test:ui` — interface vitest
- `pnpm format` / `pnpm format:check` — prettier sur `client/src/**`

Depuis `client/` :
- `vitest run <fichier>` — exécuter un seul fichier de test (ex: `vitest run src/features/theme/__tests__/Hero.test.tsx`)
- `npm run build` fait `tsc -b && cross-env PRERENDER=true VITE_PRERENDER=true vite build` — le build normal génère un prérendu Puppeteer des routes `/`, `/restauration`, `/club`, `/mentions-legales`, `/confidentialite`. `build:no-prerender` saute cette étape.

`pnpm lint` (client) est un simple `tsc --noEmit` — pas d'ESLint dédié côté client au-delà de la config racine.

## Architecture

Application React 19 + Vite + TypeScript + Tailwind v4, routée par `react-router` (v7, mode déclaratif `<Routes>/<Route>`), avec state global léger via `zustand`.

### Organisation feature-based

Le code sous `client/src/` est organisé par domaine fonctionnel plutôt que par type technique :

- `features/<nom-feature>/components/`, `constants/`, parfois `store/` et `__tests__/` — chaque feature est autonome (ex: `features/theme`, `features/header`, `features/landing`, `features/menu`, `features/carre-vip`, `features/carte-boissons`, `features/programme`, `features/experience`, `features/contact`, `features/galerie`)
- `layout/` — composants de mise en page transverses (`PageShell`, `Footer`, `InfoMarquee`, `AmbientBackground`)
- `pages/` — une page par route (`HomePage`, `RestaurantPage`, `ClubPage`), assemble les sections de plusieurs features
- `components/` et `constants/` à la racine de `src/` — éléments partagés non spécifiques à une feature (ex: `MenuCategory`, `SectionShell`)

L'alias `@` pointe vers `client/src` (configuré dans `vite.config.ts` et les `tsconfig`) — toujours importer via `@/...` plutôt qu'en chemin relatif profond.

### Thématisation restaurant/club

Plusieurs composants (notamment `features/theme/components/Hero.tsx`) acceptent une prop `theme: 'restaurant' | 'club'` qui change le contenu et les CTA affichés (ex: lien de réservation "TheFork" en thème restaurant vs. lien `tel:` pour réserver un carré VIP en thème club). C'est le mécanisme central qui permet à `RestaurantPage` et `ClubPage` de réutiliser les mêmes composants avec un contenu différencié.

### Prérendu (SEO/SSG statique)

Le build de production utilise `@prerenderer/rollup-plugin` avec `@prerenderer/renderer-puppeteer` pour générer un HTML statique des routes `/`, `/restauration`, `/club`, `/mentions-legales`, `/confidentialite` (déclenché uniquement quand `PRERENDER=true`, via le script `build`). Le renderer attend l'événement `prerender-ready` sur le document — si une page ajoute un fetch ou une animation d'entrée bloquante, penser à émettre cet événement une fois le contenu prêt, sinon le prérendu peut se figer sur un état incomplet.

### Style

- Tailwind CSS v4 via `@tailwindcss/vite` (pas de fichier `tailwind.config.js` classique — configuration CSS-first, voir `client/src/index.css`)
- Prettier configuré avec `prettier-plugin-tailwindcss` (tri automatique des classes) — la config est à la racine (`.prettierrc`) et référence explicitement `client/src/index.css` comme feuille de style Tailwind

### Tests

Vitest + Testing Library (`@testing-library/react`, `jest-dom`, `user-event`), environnement `jsdom`, setup dans `client/src/test-setup.ts`. Convention observée : dossier `__tests__/` à l'intérieur de la feature testée, assertions orientées comportement utilisateur (rôle ARIA, texte visible) plutôt que détails d'implémentation.
