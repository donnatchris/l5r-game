## 1. Fondations du moteur

- [ ] Créer le package game-engine en TypeScript pur
- [ ] Configurer TypeScript en mode strict et Vitest
- [ ] Définir les types et énumérations du jeu

## 2. Représentation des cartes

- [ ] Définir CardDefinition (caractéristiques permanentes)
- [ ] Définir CardState (état dynamique)
- [ ] Créer la classe Card
- [ ] Gérer les identifiants uniques des instances
- [ ] Implémenter bow, straighten, reveal, hide
- [ ] Gérer les marqueurs et les modificateurs
- [ ] Tester les comportements élémentaires

## 3. Zones et pioches

- [ ] Créer la classe Zone
- [ ] Créer la classe Deck
- [ ] Implémenter draw, peek, shuffle
- [ ] Gérer les insertions en haut et en bas des pioches
- [ ] Gérer les défausses
- [ ] Tester les opérations sur les zones

## 4. Représentation du joueur

- [ ] Créer la classe Player
- [ ] Initialiser les decks Dynasty et Fate
- [ ] Créer la main, les provinces et les défausses
- [ ] Gérer l’honneur et la forteresse
- [ ] Gérer les zones de jeu

## 5. Représentation de la partie

- [ ] Créer la classe Game
- [ ] Créer le registre des cartes
- [ ] Initialiser les deux joueurs
- [ ] Instancier les cartes des decks
- [ ] Mettre en place la partie initiale
- [ ] Implémenter les déplacements entre zones
- [ ] Garantir la cohérence de l’état

## 6. Actions et événements

- [ ] Définir GameAction
- [ ] Définir GameEvent
- [ ] Créer le point d’entrée dispatch
- [ ] Implémenter la validation des actions
- [ ] Implémenter les actions élémentaires
- [ ] Produire les événements correspondants

## 7. Tours et phases

- [ ] Définir les phases du jeu
- [ ] Gérer le joueur actif
- [ ] Gérer la priorité
- [ ] Gérer les fenêtres d’action
- [ ] Gérer les passes et changements de phase
- [ ] Implémenter les conditions de victoire

## 8. Moteur de règles et capacités

- [ ] Définir Ability et GameEffect
- [ ] Gérer les conditions d’activation
- [ ] Gérer les coûts
- [ ] Gérer les cibles
- [ ] Résoudre les effets
- [ ] Gérer les modificateurs permanents et temporaires
- [ ] Gérer les réactions et interruptions
- [ ] Gérer les décisions en plusieurs étapes

## 9. Communication et sauvegarde

- [ ] Créer GameSnapshot et la restauration
- [ ] Créer les vues filtrées par joueur
- [ ] Calculer les actions disponibles
- [ ] Filtrer les événements confidentiels
- [ ] Garantir la reproductibilité des parties

## 10. Intégration NestJS

- [ ] Créer GameService
- [ ] Créer GameGateway
- [ ] Gérer les commandes WebSocket
- [ ] Sérialiser les actions concurrentes
- [ ] Gérer les reconnexions
- [ ] Sauvegarder les parties