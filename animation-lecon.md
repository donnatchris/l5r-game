# Créer un accueil animé avec React et CSS

L’accueil de *Test of the Jade Champion* superpose un décor fixe, des bambous qui bougent au vent, deux plans de pluie, des éclairs et un titre qui apparaît au chargement.

## 1. Préparer les images

J’ai créé avec ImageGen un panorama de bambouseraie au clair de lune et trois groupes de bambous sur fond transparent. J’ai converti les images en WebP et recadré le panorama pour le mobile. Chaque groupe de bambous est une image séparée, ce qui permet de l’animer indépendamment du décor. [Images du décor](apps/web/public/bamboo-grove/)

## 2. Superposer le décor et le texte

Dans React, j’ai placé le panorama et les bambous dans `.jade-scene`, derrière le texte et les boutons. Un élément `<picture>` choisit le panorama mobile jusqu’à 700 px. Un dégradé sombre passe devant les images pour garder le texte lisible. La balise `viewport` permet au navigateur mobile d’utiliser la largeur réelle de l’écran. [Composant React](apps/web/src/components/home/bamboo-scene.tsx#L32)

## 3. Animer les bambous

Dans le CSS, `transform-origin: 50% 98%` place le pivot près du pied des tiges. Les `@keyframes` décrivent les positions successives. `rotate()` fait pencher l’image et `skewX()` la déforme horizontalement. Les trois groupes ont des cycles de 10, 13 et 14 secondes. Leur délai négatif les fait démarrer à différents moments du cycle, comme si le vent avait déjà commencé à souffler. [Animation des bambous](apps/web/src/components/home/bamboo-scene.css#L27)

## 4. Faire tomber la pluie et éclairer la scène

Chaque goutte est un trait dessiné avec un dégradé CSS. React lui donne une position, une durée et un délai de départ. L’animation translate ces traits en diagonale, du haut vers le bas. Les traits du premier plan sont plus longs et plus rapides, ce qui donne une impression de profondeur. [Calcul des positions](apps/web/src/components/home/bamboo-scene.tsx#L3) · [Pluie en CSS](apps/web/src/components/home/bamboo-scene.css#L79)

L’éclair est un polygone CSS associé à un halo bleuté. `mix-blend-mode: screen` éclaircit les bambous et la pluie sous ce halo. Une animation d’opacité déclenche trois lueurs isolées sur un cycle de 46 secondes. Chaque lueur monte rapidement, puis s’estompe. [Éclair et halo](apps/web/src/components/home/bamboo-scene.css#L117)

## 5. Animer le titre et ajouter la pause

Motion anime l’arrivée du titre et de son bloc. En 650 ms, le bloc remonte de 12 px et passe de 72 % à 100 % d’opacité. Le bouton **Pause animation** change l’état React `paused`, que CSS lit via `data-paused`. `animation-play-state: paused` fige le décor. La lueur disparaît pendant la pause. Quand le système demande de réduire les animations, les bambous restent fixes, la pluie et les éclairs sont masqués et le titre s’affiche directement. [Entrée du titre](apps/web/src/components/home/home-hero.tsx#L24) · [Pause CSS](apps/web/src/components/home/bamboo-scene.css#L193)

## 6. Prolonger l’accueil et relier la page au jeu

J’ai associé `Home` à la route publique `/`. La page assemble `HomeHero` et `HomeAbout`. Le premier reçoit l’en-tête du compte et transmet l’état de pause à `BambooScene`. Le second présente le jeu sous le décor. **Discover L5R** mène à cette section, tandis que **Open the demo board** ouvre `/game/demo`, qui demande une session. J’ai vérifié dans Chrome le cadrage à 390 et 1 440 px, la pause au clavier et le retour à la démo après connexion, avec des réponses d’authentification simulées. [Présentation](apps/web/src/components/home/home-about.tsx#L14) · [Routeur](apps/web/src/router.tsx)

**À essayer** — Passe `--wind-duration` de `10s` à `20s` dans `.jade-bamboo-right`. Seul le groupe de droite oscillera deux fois plus lentement.
