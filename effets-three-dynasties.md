# Effets de jeu de Three Dynasties

Inventaire des **502 cartes** de l’édition, d’après le texte et les mots-clés de leur impression dans [three-dynasties.sqlite](apps/api/three-dynasties.sqlite). Les numéros correspondent à `printings.collector_number`. La fiche générale (`cards.data`) fournit le type de carte. Le champ structuré `play` a servi de recoupement pour Three Dynasties. Le texte de l’impression prime en cas d’écart. Les variantes d’autres éditions et le texte d’ambiance sont hors périmètre.

## Répertoire des effets

Les opérations ci-dessous regroupent les variantes qui changent les cibles, la quantité, le calcul, la durée ou le moment d’application. Le relevé par carte détaille ces variantes et conserve l’ordre des opérations lorsque celui-ci compte.

| Domaine | Familles d’effets en pseudo-code |
| --- | --- |
| État des cartes | `incliner(carte \| unité)`, `redresser(carte \| unité)`, `empêcher_redressement(cible, durée)`, `remplacer_redressement(par=retirer_jeton)`, `révéler(carte)`, `regarder(cartes)`, `rendre_face_visible(carte)` |
| Sortie de jeu | `détruire(carte \| unité \| province)`, `défausser(carte)`, `bannir(carte)`, `renvoyer_en_main(carte, destinataire)`, `remettre_dans_paquet(carte, dessus \| dessous \| mélanger)`, `empêcher_sortie(carte, cause)` |
| Main et paquets | `piocher(joueur, n)`, `piocher_en_plus(joueur, n, échéance)`, `défausser(main \| dessus_paquet \| province, n, choix \| hasard)`, `chercher(zone_ou_zones, filtre)`, `regarder_dessus(paquet, n)`, `remettre_dans_ordre(cartes, même \| libre)`, `mélanger(paquet)` |
| Provinces | `gagner_province(joueur)`, `détruire(province)`, `modifier_résistance(provinces, ±n)`, `plafonner_résistance(province, valeur_imprimée)`, `retirer_contenu(province, destination)`, `remplir(province, source, face_visible?)` |
| Entrée et contrôle | `mettre_en_jeu(carte, zone)`, `recruter(carte, depuis, coût, conditions)`, `équiper(attachement, Personnalité, depuis, coût)`, `transférer(attachement, Personnalité)`, `créer_carte(type, statistiques, traits, capacités, lieu)`, `prendre_contrôle(carte)`, `rendre_contrôle(carte, propriétaire)`, `importer_copie(hors_partie)` |
| Statistiques et jetons | `modifier(F \| C \| PH \| PS \| GP \| FV, ±n)`, `fixer(statistique, valeur)`, `multiplier(statistique, facteur, arrondi)`, `annuler_modificateurs(statistique, signe, source)`, `ajouter_jeton(cible, type, n, modificateurs)`, `retirer_jeton(cible, type, n)`, `plafonner_jetons(cible, type, n)` |
| Or et coûts | `produire_or(n, dépense_autorisée)`, `ajuster_coût(action \| carte, ±n, condition)`, `ajouter_coût(action, paiement)`, `remplacer_paiement(coût, substitut)`, `ignorer_coûts(action)`, `ignorer_exigence_honneur(recrutement)` |
| Honneur et Faveur | `gagner_honneur(joueur, n)`, `perdre_honneur(joueur, n)`, `modifier_gain_ou_perte_honneur(±n \| ×n)`, `empêcher_gain_ou_perte_honneur(périmètre)`, `déshonorer(p)`, `réhonorer(p)`, `seppuku(p) = réhonorer(p) puis détruire(p), effets non annulables`, `prendre_faveur(joueur)`, `défausser_faveur(joueur)`, `modifier_lobby(bonus, fenêtre, coût, limite)` |
| Armées et champs de bataille | `assigner(p, champ, permissions)`, `déplacer(p, destination)`, `renvoyer_chez_soi(p)`, `échanger_lieux(p1, p2)`, `obliger_ou_interdire(attaque \| assignation \| mouvement)`, `ignorer_contribution_F(p, bataille)`, `réattribuer_contribution_F(p, armée)`, `ajouter_force_totale(armée, n)` |
| Attaques et résolution | `créer_attaque(défenseur, Raid?, supplémentaire?)`, `modifier_résolution(attaque_ou_bataille, étape, remplacement)`, `donner_priorité(joueur, première_action_Battle_ou_passe)`, `accorder_recon(joueur, provinces)`, `poser_terrain(terrain, champ, politique_de_remplacement)` |
| Attaques ciblées | `peur(n, cible) → incliner_si_légal`, `mêlée(n, cible) → détruire_si_légal`, `tir(n, cible) → détruire_si_légal`, `modifier_attaque(force, statistique_comparée, cibles_légales, combinaison, effets_supplémentaires)` |
| Duels | `défier(personnalité, adversaire, refus?)`, `substituer_duelliste(p, remplaçant)`, `choisir_statistique_duel(F \| PH)`, `modifier_FV(cartes_focus)`, `remplacer_issue_duel(victoire, défaite)`, `appliquer_effets_refus_ou_résultat()` |
| Capacités et règles | `ajouter(cible, capacité \| trait \| mot_clé)`, `retirer(cible, capacité \| mot_clé)`, `copier(carte \| capacité \| F)`, `traiter_comme(cible, état_ou_mot_clé, pour_test)`, `autoriser_action_supplémentaire(fenêtre, filtre)`, `autoriser_réutilisation(capacité, n)`, `modifier_fenêtre(action, timing)`, `interdire_action(critères, durée)` |
| Réactions et protections | `annuler(action \| effet \| attaque \| modificateur)`, `rediriger_cible(action, cible_légale)`, `rendre_inciblable(cible, source)`, `empêcher(état \| mouvement \| équipement \| transfert \| copie \| destruction)`, `protéger_contre_annulation(effet)`, `empêcher_réduction(effet)` |
| Victoire et départ | `modifier_seuil(victoire_honneur \| défaite_déshonneur, ±n)`, `exclure_anneau_du_comptage_illumination(anneau)`, `gagner_partie(joueur, condition)`, `commencer_en_jeu(carte, inclinée?)`, `commencer_avec_faveur(joueur, condition)` |

## Conventions de lecture

- `F` = Force, `C` = Chi, `PH` = honneur personnel, `PS` = résistance de province, `GP` = production d’or, `FV` = valeur de focus, `G` = or et `H` = honneur familial. `p` désigne une Personnalité, `champ` le champ de bataille courant et `source` la carte de la ligne. Les noms anglais comme `Open`, `Battle`, `Holding` et `Follower` reprennent ceux de la base.
- `moment [coûts ou prérequis] → effets` distingue le paiement et la résolution. `?` indique une option et `;` une succession. `avant`, `après`, `tant que`, `permanent` et les échéances indiquent la durée ou le déclenchement. Quand le texte ne donne pas de durée, la durée suit la règle applicable.
- Les mots-clés mécaniques imprimés restent des références aux règles, notamment `Unique`, `Singular`, `Experienced`, `Loyal`, `Legacy`, `Enduring`, `Kharmic`, `Renew`, `Destined`, `Expendable`, `Reserve`, `Conqueror`, `Cavalry`, `Naval`, `Elite`, `Tactician`, `Duelist`, `Kensai`, `Weapon`, `Armor` et `Terrain`. Les cartes qui accordent, retirent ou modifient ces mots-clés figurent dans le relevé. Les rappels présents sur les impressions donnent notamment `Renew → remplir face visible après sortie de province vers le jeu`, `Enduring → mettre l’Event en jeu au début du tour s’il est révélé ou déjà visible`, `Singular → limiter à un exemplaire en jeu` et `Terrain → mettre en jeu au champ courant en détruisant les autres Terrains, sauf exception`.
- `Invest`, `Equip`, `Yu` et `Focus` sont des points d’entrée de traits. `Recon` peut marquer une province pour ses batailles. `Courtesy` s’applique si le joueur n’a pas commencé, `Compassion` quand il a moins de provinces que son adversaire, et `Sun` ou `Moon` limitent l’action au tour du joueur ou hors de son tour, respectivement.
- La production d’or de base des Holdings et Strongholds ainsi que les valeurs imprimées servant à initialiser la partie sont des données de carte. Le relevé explicite les textes qui les modifient. Une destruction, une défausse et un bannissement restent trois opérations distinctes.

## Actions et effets du règlement

La page demandée présente la version **Onyx** des règles complètes issues de Twenty Festivals. La **fiche Three Dynasties** précise les modifications applicables au jeu de cartes inventorié ici. Les liens de chaque ligne indiquent la règle utilisée. [Comprehensive Rules](https://l5r.donnat.dev/en/comprehensive-rules) · [Three Dynasties Rules Datasheet](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit)

### Actions du joueur

| Action | Pseudo-code |
| --- | --- |
| Cycle | `à votre premier tour → choisir ≥1 carte face visible de vos provinces ; placer sous Dynasty dans l’ordre choisi ; remplir les provinces libérées ; retourner les cartes de vos provinces face visible`. [Cycle](https://l5r.donnat.dev/en/comprehensive-rules#cycle) |
| Equip | `Open, Repeatable [payer le coût de l’attachement] → attacher votre Follower, Item ou Spell ciblé depuis votre main à votre Personnalité ciblée ; déclencher Equip`. Un effet peut changer la source, le paiement, la destination ou la fenêtre. Attacher directement une carte et l’équiper sont deux opérations distinctes. [Equip](https://l5r.donnat.dev/en/comprehensive-rules#equip) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Lobby | `Political Open [votre tour, H supérieur à chacun après modificateurs de Lobby, incliner votre Personnalité redressée ciblée de PH ≥1] → prendre la Faveur`. Les bonus de Lobby modifient la comparaison. Les Winds peuvent fournir une autre condition ou action de Lobby. [Lobby](https://l5r.donnat.dev/en/comprehensive-rules#lobby) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Faveur, Open | `Political Open [votre tour, défausser la Faveur et 1 carte Fate de la main] → piocher 1`. Les capacités des Winds s’ajoutent aux deux capacités de Faveur du règlement. [Rulebook Favor Open](https://l5r.donnat.dev/en/comprehensive-rules#rulebook-favor-open) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Faveur, Battle | `Political Battle [défausser la Faveur] → renvoyer chez elle une Personnalité ennemie attaquante ciblée`. [Rulebook Favor Battle](https://l5r.donnat.dev/en/comprehensive-rules#rulebook-favor-battle) |
| Kharmic | `Repeatable Open [2G] → défausser une Kharmic de la main puis piocher 1, ou défausser une Kharmic de votre province puis remplir face visible`. Keitaku (#325) modifie le coût et le filtre. [Kharmic](https://l5r.donnat.dev/en/comprehensive-rules#kharmic) |
| Recruit | `Repeatable Dynasty [coût de la carte, +2G si Personnalité avec un alignement qu’elle ne partage pas avec vous ; vérifier son exigence d’Honneur] → recruter Holding ou Personnalité ciblée face visible de votre province ; Holding entre incliné`. En bataille, l’effet recrute normalement dans votre armée au champ courant. [Recruit](https://l5r.donnat.dev/en/comprehensive-rules#recruit) |
| Proclaim | `à l’annonce du recrutement [votre tour, 1/tour, Personnalité de votre clan recrutée depuis une province] → choisir de proclamer ? ; si oui, donner Proclaim à l’action et gagner le PH de la Personnalité après son entrée`. Jotsu Eihime (#118) peut remplacer ce gain. [Proclaim](https://l5r.donnat.dev/en/comprehensive-rules#proclaim) |
| Dynasty Discard | `Repeatable Dynasty → défausser une carte face visible d’une de vos provinces`. Le remplissage de règle s’applique ensuite. [Dynasty Discard](https://l5r.donnat.dev/en/comprehensive-rules#dynasty-discard) |
| Legacy | `Dynasty [1/partie, défausser une carte de votre province] → chercher une carte Legacy dans Dynasty ; remplir cette province face visible avec la carte trouvée`. Une recherche infructueuse se termine sans perte de la partie. [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Terrain | `Battle depuis le Terrain → détruire un Terrain si possible ; mettre celui-ci en jeu au champ`. Les capacités de cartes peuvent modifier la fenêtre ou protéger les Terrains. [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Conquest | `Reaction après résolution de bataille [1/bataille] → redresser l’unité de votre Conqueror attaquant ciblé au champ ; empêcher son inclinaison due à cette résolution`. [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Naval Invasion | `Engage [attaquant, 1/phase d’Attaque] → obtenir la première Battle si elle provient de l’unité d’une Personnalité Naval`. [Naval Invasion](https://l5r.donnat.dev/en/comprehensive-rules#naval-invasion) |
| Reserve | `Absent Repeatable Battle [payer, cible opposée à l’arrivée] → recruter Personnalité Reserve au champ` ou `Repeatable Battle [payer, attachement opposé à l’arrivée] → équiper Reserve à votre Personnalité ciblée au champ`. [Reserve](https://l5r.donnat.dev/en/comprehensive-rules#reserve) |
| Tactical Advantage | `Battle du Tactician [défausser 1] → cette Personnalité +F égale à la FV de la carte défaussée`. La capacité de règle est non copiable et non retirable. [Tactician](https://l5r.donnat.dev/en/comprehensive-rules#tactician) |
| Anneau | `condition imprimée accomplie → jouer immédiatement depuis la main ?` ; `utiliser capacité en jeu avec ses coûts, ou la jouer depuis la main sans s’incliner → zone de résolution → défausse`. Un effet adverse peut bannir vos Anneaux s’il le précise. [Rings](https://l5r.donnat.dev/en/comprehensive-rules#rings) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |

Le document Onyx comprend également les actions ci-dessous. Le relevé conserve leur fenêtre Onyx quand la fiche Three Dynasties ne fournit pas de correspondance explicite.

| Action Onyx | Pseudo-code et état dans Three Dynasties |
| --- | --- |
| Cavalry | `Absent Engage → déplacer au champ votre Personnalité redressée ciblée d’une unité Cavalry, depuis tout lieu`. Three Dynasties rétablit les manœuvres de Cavalerie avec leurs propres règles d’assignation. [Cavalry](https://l5r.donnat.dev/en/comprehensive-rules#cavalry) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Courage et Honor | `Courage Interrupt, Repeatable [défausser une carte Courage] → ±2 à une Peur de l’action` ; `Honor Interrupt, Repeatable [défausser une carte Honor] → amplifier ou réduire de 1 un gain ou une perte de H de l’action`. Three Dynasties réintroduit les Reactions. Les Strategies titrées Courage et Honor du catalogue ont les effets des lignes #389 et #413. [Courage](https://l5r.donnat.dev/en/comprehensive-rules#courage) · [Honor Keyword](https://l5r.donnat.dev/en/comprehensive-rules#honor-keyword) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Duty et Honesty | `Duty Open [défausser 1] → mélanger une carte visible de province dans son paquet ; remplir avec Duty défaussée vivante` ; `Honesty Repeatable Battle → retourner en main une Honesty face cachée`. Ces capacités requièrent les mots-clés Duty et Honesty. [Duty](https://l5r.donnat.dev/en/comprehensive-rules#duty) · [Honesty](https://l5r.donnat.dev/en/comprehensive-rules#honesty) |
| Inheritance | `Dynasty [vous n’avez pas commencé, 1/partie, retourner Stronghold] → votre Holding ciblé +3GP`. La fiche Three Dynasties supprime cette action et précise la mise en jeu de Bamboo Harvesters (#013) avec Courtesy. [Inheritance Rule](https://l5r.donnat.dev/en/comprehensive-rules#inheritance-rule) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |

### Effets automatiques et procédures

| Événement ou règle | Pseudo-code |
| --- | --- |
| Mise en place et tour | `installer Stronghold ; H = honneur de départ ; départager le plus haut H au hasard si égalité ; mélanger les deux paquets ; créer et remplir 4 provinces face cachée ; piocher 5`. Three Dynasties ajoute Bamboo Harvesters incliné chez le joueur avec Courtesy. `début de tour → redresser vos cartes ; révéler vos provinces ; résoudre les Events disponibles dans l’ordre choisi avant les actions Open`. `fin de tour → piocher 1 Fate ; défausser le surplus au-delà de la taille maximale de main (8 de base)`. [Play of the Game](https://l5r.donnat.dev/en/comprehensive-rules#play-of-the-game) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Events et remplissage | `Event visible au début de votre tour → résoudre ou mettre en jeu si Enduring ; remplir la province face cachée`. `sortie d’une carte de province → traiter les déclenchements ; si toujours vide, remplir depuis dessus de Dynasty face cachée`. `Renew → remplir face visible`. Si Dynasty redevient disponible, remplir les provinces vides de gauche à droite. Par défaut, une province gagnée est ajoutée à gauche. [Provinces](https://l5r.donnat.dev/en/comprehensive-rules#provinces) · [Renew](https://l5r.donnat.dev/en/comprehensive-rules#renew) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Or | `paiement → incliner Stronghold ou Holding producteur ; produire GP ; dépenser ; conserver surplus libre jusqu’à la fin de la phase`. L’or réservé ne rejoint pas la réserve libre. [Paying Gold Costs](https://l5r.donnat.dev/en/comprehensive-rules#paying-gold-costs) |
| Attaque et assignation | `déclaration facultative du joueur actif → créer un champ par province du défenseur`. En Three Dynasties, `manœuvres Infantry → attaquant puis défenseur assignent Infantry ou Cavalry ; manœuvres Cavalry → attaquant puis défenseur assignent uniquement Cavalry, vers un champ occupé sauf exception`. La fiche prévoit une exception si le défenseur n’a assigné personne. `attaquant choisit l’ordre des batailles ; une par champ`. [Attack Phase](https://l5r.donnat.dev/en/comprehensive-rules#attack-phase) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Résolution de bataille | `F_armée = somme des F des Personnalités et Followers redressés, plus Elite et autres exceptions ; comparer`. `victoire → détruire l’armée perdante ; si attaquant et écart > PS, détruire aussi la province`. `égalité avec unités des deux côtés → détruire les deux armées`. `gagner 2H par carte ennemie détruite par résolution ; en égalité appliquer aux deux camps`. Ensuite incliner les attaquants encore présents puis les faire rentrer. Faire rentrer les défenseurs à l’issue du dernier combat, ou d’une bataille créée séparément, et défausser les Terrains du champ. [Battle Resolution](https://l5r.donnat.dev/en/comprehensive-rules#battle-resolution) · [After Resolution](https://l5r.donnat.dev/en/comprehensive-rules#after-resolution) · [Elite](https://l5r.donnat.dev/en/comprehensive-rules#elite) |
| Raid | `effet crée attaque supplémentaire → créer un seul champ sans province ; résolution exclut destruction des provinces et de l’armée défendante`. Interdire le mouvement depuis ce champ vers un autre champ pendant le Raid. Le gain de Raid peut être défini par la carte. [Raid Attacks and Raid Battles](https://l5r.donnat.dev/en/comprehensive-rules#raid-attacks-and-raid-battles) |
| Attaques ciblées | `cible usuelle = Follower ennemi ou Personnalité ennemie sans Follower ; si F ≤ puissance, Peur incline, Mêlée et Tir détruisent`. `combiner effets de même type depuis une même unité → additionner leur puissance et appliquer l’intersection des ciblages`. En Three Dynasties, `Tir autorisé contre province → province −PS égale à la puissance du Tir`. [Fear](https://l5r.donnat.dev/en/comprehensive-rules#fear) · [Ranged Attack](https://l5r.donnat.dev/en/comprehensive-rules#ranged-attack) · [Combining](https://l5r.donnat.dev/en/comprehensive-rules#combining) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Duel | `défi accepté → défié choisit focus ou frappe ; alterner ; focus depuis main ou dessus de Fate à l’aveugle, jusqu’à 4 par joueur ; à la frappe, révéler les focus, résoudre leurs effets, comparer statistique de duel (C par défaut) + ΣFV ; appliquer conséquences ; défausser focus`. `égalité → les deux perdent, sauf départage par Duelist seul ou autre effet`. [Duel](https://l5r.donnat.dev/en/comprehensive-rules#duel) · [Duelist](https://l5r.donnat.dev/en/comprehensive-rules#duelist) |
| Mort, honneur et sortie | `C = 0 → détruire Personnalité`. `destruction de Personnalité déshonorée → contrôleur perd son PH imprimé en H`. `Personnalité quitte le jeu → sortir les attachements de la même façon`. `gain de H éligible lié à vos Personnalités déshonorées → réhonorer à la place`. `province détruite → cartes de son contenu et fortifications vers la défausse`. [Chi Death](https://l5r.donnat.dev/en/comprehensive-rules#chi-death) · [Honorable and Dishonorable](https://l5r.donnat.dev/en/comprehensive-rules#honorable-and-dishonorable) · [Rehonoring](https://l5r.donnat.dev/en/comprehensive-rules#rehonoring) · [Unit](https://l5r.donnat.dev/en/comprehensive-rules#unit) · [Provinces](https://l5r.donnat.dev/en/comprehensive-rules#provinces) |
| Destined, Expendable et Resilient | `Destined après entrée → contrôleur pioche 1` ; `Expendable après destruction → ancien contrôleur pioche 1` ; `Resilient [1/partie par carte] → empêcher sa destruction par résolution de bataille, ses attachements restent exposés`. [Destined](https://l5r.donnat.dev/en/comprehensive-rules#destined) · [Expendable](https://l5r.donnat.dev/en/comprehensive-rules#expendable) · [Resilient](https://l5r.donnat.dev/en/comprehensive-rules#resilient) |
| Experienced | `Dynasty → superposer Personnalité plus expérimentée à sa version admissible ; ignorer coûts et exigence d’Honneur ; bannir l’ancienne carte ; conserver identité, états, attachements, jetons et effets en cours ; supprimer les déclenchements d’entrée et de sortie`. [Experienced](https://l5r.donnat.dev/en/comprehensive-rules#experienced) |
| Discipline, Invest et Equip | `Discipline [supplément imprimé] → jouer une capacité depuis la défausse ; bannir après son action ou à sa prochaine sortie si elle est entrée en jeu`. `Invest → choisir de payer le supplément ; sur permanent, après entrée appliquer le trait et conserver le supplément au coût de la carte ; sur Strategy, intégrer le coût et l’effet à l’action`. `Equip: → déclencher après avoir équipé l’attachement`. [Discipline](https://l5r.donnat.dev/en/comprehensive-rules#discipline) · [Invest](https://l5r.donnat.dev/en/comprehensive-rules#invest) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Contraintes mécaniques | `Loyal → réserver contrôle à alignement partagé` ; `Unique → empêcher le contrôle d’un doublon par le même joueur` ; `Singular → empêcher un second exemplaire en jeu` ; `Weapon → limite 1 par Personnalité ; Kensai → 2 si aucune Two-Handed` ; `Tireless → autoriser capacité de carte inclinée` ; `Repeatable → lever la limite d’usage usuelle`. [Specific Game Terms and Procedures](https://l5r.donnat.dev/en/comprehensive-rules#specific-game-terms-and-procedures) · [Règles d’usage dans Oracle](https://oracleofthevoid.com/browse/help/fields/l5r) |
| Recon et Wealth | `cibler province avec action Recon → le joueur a Recon à tous ses champs créés ce tour` ; une carte peut l’accorder directement ; `chaque jeton Wealth → +1GP à son Holding producteur`. [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) · [Règles Dynasty](https://sites.google.com/view/the-onyx-lives-project/home/three-dynasties-primer-rules-changes-dynasty) |
| Action et réaction | `annoncer → payer les coûts → résoudre les effets dans l’ordre ; cible requise absente pendant la résolution → sauter l’effet qui en dépend, puis poursuivre les effets indépendants`. `Sun Open → votre tour ; Moon Open → autre tour ; Open sans restriction → tout tour`. Les Reactions appliquent leur déclencheur et s’affranchissent des règles de présence et de lieu. [Action Sequence](https://l5r.donnat.dev/en/comprehensive-rules#action-sequence) · [Fiche Three Dynasties](https://docs.google.com/document/d/13yBZENP3ynp4yHcGLjOzhnUtDlRh9nhqksJodLYtJpU/edit) |
| Fin de partie | `aucune province → défaite militaire immédiate ; H ≤ −20 en fin de votre tour → défaite par Déshonneur ; H ≥40 au début de votre tour → victoire d’Honneur ; contrôler 5 Anneaux d’éléments différents → victoire par Illumination`. Les cartes peuvent changer les seuils ou introduire une condition supplémentaire. [Player Winning and Losing](https://l5r.donnat.dev/en/comprehensive-rules#player-winning-and-losing) |


## Relevé par carte

### 001–066 · Événements et Holdings

- **001 · Abandoning the Fortunes** — `avant fin de chaque tour [Dynasty du joueur vide] → ce joueur choisit et détruit 1 de ses Personnalités ou Holdings par province vide`
- **002 · Annexation - exp** — `après première destruction de province par résolution de bataille de votre armée ce tour → gagner une province`
- **003 · Death of Hantei XL** — `Event → détruire la Personnalité en jeu à F d’unité maximale (choisir si égalité) ; son contrôleur pioche 2`
- **004 · Enlightened Ruler - exp** — `Event [défausser 1 ?] → chercher Ring dans défausse et Fate ; montrer ; mettre en main ; si ce Ring entre en jeu ce tour, +3H`
- **005 · Gifting Ceremony** — `Event → choisir chercher Item dans Fate, montrer et mettre en main, ou +2H, ou passer`
- **006 · Harsh Choices** — `Event [détruire cette province ?] → piocher 3`
- **007 · Hototogitsu - exp** — `Event → donner 1 jeton Wealth à chacun de vos Holdings (chaque jeton : +1GP)`
- **008 · Imperial Benefices** — `Compassion → gagner une province ; si aucun autre joueur n’a plus de H, piocher 3 puis mélanger 2 cartes de votre main dans votre paquet`
- **009 · Impressment** — `après avoir équipé un Follower depuis votre main → piocher 1 ; défausser 1 sauf si Follower Ronin`
- **010 · Restoring the Jade Throne** — `Event → choisir prendre la Faveur ou +3H`
- **011 · Suspicions** — `après début de votre phase d’Action → chaque joueur −1H`
- **012 · The New Order - exp** — `continu → seuil victoire d’Honneur +5 ; seuil défaite par Déshonneur −5 ; tant que vous avez la Faveur, vos Personnalités opposées +1F`
- **013 · Bamboo Harvesters** — `début de partie [Courtesy, carte hors deck] → mettre en jeu incliné ; empêcher son redressement avant votre 2e tour ; continu → vos provinces +2PS`
- **014 · Bansho** — `Battle/Open [un joueur a perdu H à cause d’une carte d’un autre joueur ce tour] → votre Humain ciblé +3F`
- **015 · Blue Tanuki Bar** — `Sun Open [incliner source] → donner à la Personnalité ciblée 1 jeton Sake (+1F)`
- **016 · Chugo Seido** — `avant qu’une action adverse cible votre Personnalité [détruire source] → rediriger vers un de vos Samurai au même lieu si légal`
- **017 · Disreputable Machiwari** — `continu → vos Gambling Houses, Geisha Houses et Sake Houses +1GP`
- **018 · Emerald Hills** — `après entrée → 1 Wealth à votre autre Farm ciblée`
- **019 · Expendable Resources** — `Battle [détruire votre Personnalité ciblée] → piocher 1`
- **020 · Exuberant Miko** — `Open [incliner et détruire source] → défausser la carte de votre province ciblée ; remplir avec une de vos Personnalités défaussées vivantes`
- **021 · Fallow Fields** — `après recrutement → chercher dans Dynasty une Farm moins chère ; mettre en jeu inclinée en ignorant le coût`
- **022 · Famous Bazaar** — `Renew → après entrée depuis une province, remplir celle-ci face visible`
- **023 · Fine Silk Merchant** — `continu → source +1GP par action de vos Retainers résolue ce tour, maximum +2GP`
- **024 · Forest** — `production → +1GP pour payer un seul Follower ou une seule Personnalité Nonhuman`
- **025 · Fortune's Folly** — `après entrée → défausser le dessus de Fate ; source reçoit 1 Wealth, ou 2 si FV impaire`
- **026 · Forward Camp** — `après création d’une phase d’Attaque → redresser source`
- **027 · House of Plum Blossoms** — `Sun Open [incliner source] → le joueur ciblé avec une Personnalité déshonorée ou sans Personnalité perd 2H`
- **028 · House of Virtues** — `Courtesy → source +1GP`
- **029 · Imperial Assembly - exp** — `continu → empêcher les effets de carte de sortir source du jeu ; fin de chaque tour si gain de ≥3H durant celui-ci → gagner 1 Clout ; après début de votre tour si ≥16 Clout → gagner la partie`
- **030 · Izaku Librarian** — `production → +1GP pour un seul Spell ; Open [incliner source] → piocher 1 ; défausser 1`
- **031 · Jade Pearl Inn** — `après recrutement depuis province → chercher Holding non-Unique de coût imprimé 1G dans Dynasty ; remplir cette province avec lui face visible`
- **032 · Jade Works** — `production → +2GP pour une seule carte Jade`
- **033 · Kioku Naki Okiya** — `après inclinaison de source → −1H sauf si vous contrôlez une Personnalité déshonorée`
- **034 · Kitsune Den** — `Political Sun Open [détruire source] → réhonorer ≥1 Personnalité déshonorée ciblée ; gagner H égal au maximum de leur PH imprimé`
- **035 · Landed Gentry** — `Battle [incliner source] → 1 à 5 Personnalités ennemies ciblées −1F chacune`
- **036 · Marshalling Grounds** — `production → +1GP pour un seul Follower ; Battle [incliner source] → votre Follower ciblé +3F`
- **037 · Militia Training Ground** — `Open [2G] → créer Follower 0F et l’attacher à votre Personnalité ciblée`
- **038 · Otokoshi District** — `Tireless Open [détruire source] → piocher 1 ; donner 1 Wealth à votre Market ciblé`
- **039 · Oracle of the Void - exp2** — `entrée → −1G si vous avez moins de cartes en main que chacun des autres joueurs ; Sun Open [incliner source] → donner Renew à 1 ou 2 cartes ciblées de vos provinces ; autre Sun Open [incliner source] → piocher 1`
- **040 · Platinum Mine** — `production → +1GP pour un seul attachement`
- **041 · Productive Mine** — `Kharmic → admissible à la défausse de règle pour remplir sa province face visible (aucune autre capacité imprimée)`
- **042 · Provision Storehouse** — `Battle [incliner et détruire source] → vos Followers au champ +1F chacun`
- **043 · Remote Temple** — `Open [incliner source] → chercher Ring dans Fate ; montrer ; mettre en main ; défausser 1 ; détruire source`
- **044 · Rice Farm** — `après début de votre tour → donner 1 Wealth à source`
- **045 · Second City Outpost** — `Tireless Dynasty [XG] → équiper Follower ciblé depuis votre main à votre Personnalité ciblée recrutée ce tour, −2G`
- **046 · Sheltered Port** — `continu → source +1GP par Market et autre Port que vous contrôlez`
- **047 · Shinsei's Shrine - exp** — `Sun Open [incliner source, défausser 1] → chercher Ring dans défausse et Fate ; montrer ; mettre en main`
- **048 · Shrine to Amaterasu** — `Sun Open [incliner et bannir source] → défausser la carte de votre province ciblée ; remplir avec votre Event défaussé face visible ; bannir l’Event après sa prochaine résolution de la partie`
- **049 · Shrine to Daikoku** — `après entrée → votre Holding incliné produisant de l’or ciblé +1GP tant que source est en jeu`
- **050 · Small-Time Bully** — `après recrutement [vous contrôlez Courtier ou Magistrate] → déshonorer une Personnalité ciblée ?`
- **051 · Temple of Serenity** — `Battle [XG, incliner source] → équiper Spell sur votre Shugenja ciblé opposé à −2G ; +1H ou +2H en défense`
- **052 · Temples of Gisei Toshi** — `Open [incliner source] → nommer Follower, Item ou Spell ; regarder les 4 premières cartes de Fate ; montrer et prendre en main une carte correspondante ?`
- **053 · Temple to Shinsei** — `Sun Open [incliner source et votre Monk ou Shugenja ciblé] → +2H`
- **054 · Tesshin Forge** — `Battle [incliner source] → redresser votre Weapon ciblée ; Open [incliner et détruire source] → reprendre votre Weapon défaussée ciblée en main`
- **055 · The Daimyo's Gift - exp2** — `Courtesy Tireless Dynasty → retourner face visible la carte de votre province ciblée ; Sun Open [incliner source] → +1H`
- **056 · The Ivory Courtroom** — `après recrutement → prendre la Faveur ; réhonorer votre Personnalité ciblée ? ; Political Open [XG, source dans votre province] → recruter source`
- **057 · Trading Hub** — `après recrutement d’un Port [source sans Wealth] → lui donner 1 Wealth`
- **058 · Tranquil Garden** — `Open [incliner source] → cibler Ring en jeu ou dans votre défausse ; en jeu : redresser ; sinon : mettre en main puis détruire source`
- **059 · Traveling Peddler** — `Sun Open [incliner source, 3G] → piocher 1`
- **060 · Troublesome Metsuke** — `Political Battle [incliner source] → chef ennemi peut incliner une de ses Personnalités redressées au champ ; s’il pouvait et refuse, vous pouvez prendre +2H ou lui infliger −2H`
- **061 · Twilight Mountain Mine** — `production → +2GP pour un seul Armor ou Weapon`
- **062 · Vast Paddy Fields** — `continu → première Farm que vous recrutez chaque tour a Renew`
- **063 · Western Hub Sake Works** — `Open [incliner source] → cibler Personnalité de PH ≤2 ; montrer dessus de Fate ; incliner la cible si FV > son C`
- **064 · Wheat Farm** — `après entrée → donner 1 Wealth à chacune de 0 à 2 autres Farm Holdings`
- **065 · Yukihime's Hot Springs** — `Open [incliner source] → interdire l’usage des capacités du Holding ciblé`
- **066 · Zokujin Burrows** — `avant inclinaison pour produire de l’or [incliner une autre de vos Mines ?] → source +3GP`

### 067–191 · Personnalités

- **067 · Hida Adokenai - exp** — `Engage → chef ennemi défausse 1, au hasard s’il contrôle une carte Shadowlands au champ ; Tireless Battle → redresser p ciblée, ou l’incliner si déshonorée ou Shadowlands`
- **068 · Hida Anshin** — `Battle/Open → redresser carte Hero ciblée ; si Open, défausser 1`
- **069 · Hida Gochou** — `Battle → incliner p ennemie ciblée ; interdire à son contrôleur de la cibler avec des actions ce tour`
- **070 · Hida Kyuso** — `Battle → incliner carte ennemie ciblée sans attachement ; la détruire si l’armée de source est en infériorité numérique`
- **071 · Hida Naguriko, Soul of Hida Yaheiko** — `avant destruction de source par effet de carte → annuler la destruction`
- **072 · Hida Rikako, Soul of Inexperienced Hida O-Ushi** — `Sun Open → incliner p ciblée de F inférieure à source`
- **073 · Hida Saizensen, Soul of Hida Daizu** — `après destruction de source [1/partie] → réhonorer puis recruter source chez vous sans coût ?`
- **074 · Hida Sanjiro** — `Invest [2G] → créer Armor +2F et équiper source ; Battle [source a un Item] → Peur 4`
- **075 · Hida Toranosuke, Clan Champion - exp4** — `après entrée → défausser autant de cartes de vos provinces que voulu et remplir face visible avec vos Personnalités défaussées ; Tireless Reaction [action cible votre Crab Clan au même lieu, source −2F] → annuler ses effets`
- **076 · Hida Tsushao** — `Yu → chef ennemi choisit et détruit une de ses Personnalités redressées au champ`
- **077 · Hiruma Eizo, Soul of Hiruma Tama** — `Recon Open [incliner source] → cibler province ; durant ses batailles ce tour, incliner chaque carte non-Stronghold après résolution de sa Battle`
- **078 · Hiruma Okurete, Soul of Hiruma Shigeo** — `Open → incliner attachement ciblé`
- **079 · Kaiu Houi, Soul of Kaiu Taru** — `entrée → −1G par province détruite cette partie ; Battle [défausser 1] → interdire les capacités de p ennemie ciblée ; piocher 1`
- **080 · Kaiu Kanna** — `après entrée en duel de votre Personnalité au lieu de source → utiliser sa F comme statistique du duel ; Battle [armée de source en infériorité numérique] → Peur 4`
- **081 · Kuni Doru, Soul of Kuni Daigo** — `après un tour où un autre joueur a joué Shadowlands → source +3F permanent ; après ciblage de votre Crab Clan → l’auteur défausse 1 ou les effets sont annulés`
- **082 · Kuni Kairi** — `Battle → p ciblée déshonorée ou Shadowlands contribue 0F à la résolution de cette bataille ; si Shadowlands, incliner une carte de son unité ?`
- **083 · Kuni Kinoju, Soul of Kuni Kiyoshi** — `Sun Open → 1 jeton Jade à source ; Open [incliner source, lui retirer n ≥1 Jade] → Personnalité Shadowlands ciblée −nC`
- **084 · Kuni Sanjuko, Soul of Kuni Tansho** — `Battle [défausser 1] → joueur ciblé qui oppose une unité à source défausse 1`
- **085 · Kuni Seifukusha, Witch Hunter** — `Battle → Peur 3 ; détruire les Followers et Personnalités Shadowlands qu’elle incline`
- **086 · Kuni Yurisa, Soul of Kuni Shikehime** — `continu → source +3F tant qu’opposée à au moins une Personnalité Shadowlands`
- **087 · Yasuki Hayate, Soul of Yasuki Tanimura** — `Political Reaction [paiement hors Equip/Recruit] → produire 3G réservés à cette action ; après Battle adverse ciblant source → l’auteur paie 4G ou perd 3H`
- **088 · Yasuki Iena, Soul of Yasuki Baiko** — `Political Sun Open [Faveur] → contrôleur de p déshonorée ciblée −1H ; Political Open [2G] → prendre la Faveur`
- **089 · Yasuki Juzo, Soul of Yasuki Jekku** — `Political Sun Open [payer PH imprimé de la cible −1 en G] → déshonorer p ciblée ; son contrôleur −1H, ou −2H si PH imprimé ≥3`
- **090 · Yasuki Matoi** — `continu → vos Retainers +1GP et source ne peut attaquer ; Open → après chaque inclinaison du Holding ciblé ce tour, son contrôleur −2H`
- **091 · Zurnagun** — `continu → source ne gagne pas Shadowlands ; Battle [incliner source ou un de ses Followers sauf si Recon] → déplacer p ennemie ciblée de tout lieu au champ ; la redresser ; interdire ses mouvements suivants ce tour`
- **092 · Daidoji Akoshige, Soul of Daidoji Naoshige** — `Battle → Tir 2, ou 5 avec Recon`
- **093 · Daidoji Hanshiro, Soul of Daidoji Sakihiko** — `Recon Open → cibler province ; Personnalités des autres joueurs −1F à ses champs`
- **094 · Daidoji Kousan** — `Recon Open → cibler 1 ou 2 provinces ; Personnalité ciblée +2F ou −2F`
- **095 · Daidoji Seibei** — `Battle → incliner carte ennemie ciblée sans attachement ; la détruire avec Recon`
- **096 · Daidoji Seijuro, Soul of Daidoji Soken** — `Economic Reaction [incliner source pendant paiement d’or] → produire 3G`
- **097 · Daidoji Tomokazu** — `Engage [opposé ou Recon] → créer Follower 1F et l’attacher à votre Scout ciblé ; Battle → Tir égal au nombre de cartes dans l’unité de source`
- **098 · Daidoji Yoshiro, Soul of Daidoji Narizane** — `Battle → incliner des cartes distinctes dans l’unité de p ennemie ciblée, de 0 à votre nombre d’actions Recon ce tour`
- **099 · Doji Atasuke, Soul of Doji Yorio** — `Battle [incliner source] → incliner p ennemie ciblée de PH < C de source ; +1H ; redresser source avant résolution de cette bataille`
- **100 · Doji Etsuki, Soul of Doji Numata** — `Battle → incliner p ennemie déshonorée ciblée ; modifier ±PS de cette province du PH de source`
- **101 · Doji Hisato, Clan Champion** — `début de votre tour → prendre Faveur ; Iaijutsu Battle/Sun Open → p ciblée d’un autre joueur défie source ; incliner et déshonorer le perdant ; le détruire si Battle`
- **102 · Doji Kaishime - exp** — `après entrée de votre Magistrate [1/tour] → déshonorer p ciblée de C ≤ C du Magistrate ? ; Home Battle [Faveur] → créer Magistrate Samurai Crane 3F/3C/3PH ; bannir après fin du tour ; action supplémentaire ?`
- **103 · Doji Mashiro, Soul of Doji Tajihi** — `continu → Personnalités déshonorées opposées à source −2F`
- **104 · Doji Miwako** — `continu → source +1F par autre Magistrate dans son armée ; Battle → incliner p ennemie de PH ≤ F de source`
- **105 · Doji Rintaro** — `continu → vos Scouts peuvent utiliser leurs capacités imprimées une fois de plus par tour aux champs avec Recon ; Battle [source opposée] → Tir 4 ou piocher 1 ; accorder Recon aux champs de cette province`
- **106 · Doji Shuji, Soul of Doji Nagori** — `Political Reaction [incliner source avant gain ou perte de H d’un autre joueur par action] → amplifier la variation de 1 ; +1H pour vous`
- **107 · Doji Teru** — `Open → cibler p déshonorée d’un autre joueur ; son contrôleur peut la réhonorer ; si réhonorée par cet effet, +2H pour vous, sinon source +2F`
- **108 · Doji Toju** — `continu [vous avez Faveur] → source +F égale à son PH ; Political Battle [Faveur] → Mêlée 4`
- **109 · Doji Yasuko, Soul of Doji Takeji** — `entrée → −2G si vous contrôlez Duelist ou Courtier Crane ; après résolution d’une action Strategy qui a fait gagner H → piocher 1`
- **110 · Kakita Adachi, Soul of Experienced Kakita Munemori** — `Political Open → interdire à p ciblée d’utiliser ses capacités et à son contrôleur de la cibler avec des actions jusqu’à fin de phase`
- **111 · Kakita Sayoko, Soul of Doji Rengetsu** — `Political Open [Faveur] → choisir une capacité du Holding ou de la Personnalité ciblée ; interdire son utilisation`
- **112 · Kakita Sunoko** — `Battle/Sun Open [incliner source sauf en Battle] → source défie p ciblée d’un autre joueur ; incliner le perdant`
- **113 · Kakita Tsunako, Soul of Doji Soh** — `après entrée → mettre en jeu depuis hors partie une copie d’un Wind contrôlé par un autre joueur et absent chez vous ? ; Political Sun Open [incliner source et 2 de vos Winds ciblés] → +2H`
- **114 · Wakui** — `Iaijutsu Battle → incliner p ennemie ciblée de C inférieur à source ; +1H si Samurai`
- **115 · Yasuki Inoko** — `après entrée [défausser 1 ?] → piocher 1 ; +1H ; continu → source peut Lobby si vous avez déjà utilisé Lobby exactement 1 fois ce tour`
- **116 · Yasuki Yushiro** — `Open [incliner source ou Faveur] → donner Expendable à votre p ciblée ; après sa destruction ce tour, joueur ciblé ±2H`
- **117 · Hoshi Eisai - exp2** — `après défausse d’une carte Fate pour coût ou effet de carte → piocher 1 ou remettre cette carte au-dessus de votre paquet, au choix facultatif`
- **118 · Jotsu Eihime** — `avant de gagner H en proclamant source → remplacer le gain par chercher Kiho ou Ring dans Fate et défausse, montrer, mettre en main`
- **119 · Kitsuki Goichi, Soul of Kitsuki Berii** — `Battle → renvoyer chez soi un Humain au PH minimal au champ, choisir si égalité`
- **120 · Mirumoto Goro** — `après attachement d’une Weapon à source [1/tour] → piocher 1 ; Battle [incliner une de ses Weapons] → Mêlée égale à son C`
- **121 · Mirumoto Hidetora, Soul of Mirumoto Satobe** — `continu [source a Weapon] → +1F ; Battle [incliner ou détruire une de ses Weapons] → détruire attachement ennemi ciblé`
- **122 · Mirumoto Himeka - exp** — `continu → vos Weapons ont Expendable ; Tireless Reaction [avant destruction de votre Kensai au lieu de source par effet de carte, détruire ses Weapons] → annuler sa destruction`
- **123 · Mirumoto Sui** — `continu [source a 2 Weapons] → +1F/+1C ; Battle → incliner carte ennemie ciblée de F ≤ F de source`
- **124 · Mirumoto Takanori** — `continu [source a Weapon] → +1C ; Battle → Peur égale à son C`
- **125 · Mirumoto Tsukazu, Soul of Mirumoto Dakotsu** — `continu [source a Weapon] → Elite et peut s’assigner même inclinée`
- **126 · Mirumoto Yutaro** — `Battle → Mêlée 2, +1 si source a 2 Weapons, +1 si Dark Virtue dans votre défausse`
- **127 · Shugorei** — `continu [votre tour] → source −2F ; Moon Open → avant fin de ce tour, +2H si aucune de vos provinces n’a été détruite`
- **128 · Tamori Fumio** — `Battle [incliner source] → renvoyer p ciblée chez soi si F + C < PS de la province`
- **129 · Tamori Kinzo, Soul of Tamori Kazushige** — `continu [source défend] → +2F ; Moon Open → redresser p ciblée d’un autre joueur avant fin de phase ; avant fin du tour, +2H si elle n’a pas attaqué ce tour`
- **130 · Tamori Orisuke, Soul of Tamori Muzu** — `continu [source défend] → vos autres Earth en défense +1F ; Battle → incliner carte ennemie ciblée attaquante ou sans attachement ; +1H`
- **131 · Tamori Shima** — `continu → province défendue par source +1PS par Personnalité Earth dans son armée ; Moon Open → obliger un autre joueur à déclarer une attaque ce tour et à assigner sa Personnalité redressée ciblée`
- **132 · Tamori Togara** — `Moon Open → la prochaine fois ce tour que p ciblée d’un autre joueur attaque, source +2F et acquiert Battle { incliner p ennemie ciblée ; +2H }`
- **133 · Togashi Basuke** — `après défausse depuis votre main pour coût ou effet d’action → donner à source jeton +1F/+1C`
- **134 · Togashi Chiyo** — `Battle → Mêlée 2 ; si au moins une carte détruite, action supplémentaire pour réutiliser cette capacité une 2e fois ce tour ?`
- **135 · Togashi Hachimon** — `après action supplémentaire résolue d’une carte au lieu de source → source +2F ; Battle [défausser 1] → détruire attachement ennemi ciblé ; si défausse Kiho, donner à source Battle { Tir 4 } jusqu’à Battle d’un autre joueur, jouable en action supplémentaire`
- **136 · Togashi Hoshi, Clan Champion - exp3** — `Open [incliner source ou votre Ring] → piocher 2 ; défausser 1 ; après résolution d’une action de votre Personnalité [défausser 1] → réutiliser cette action sans coûts comme action supplémentaire`
- **137 · Togashi Kyuwa** — `continu → source +F égale à la FV maximale de votre défausse ; Battle [défausser 1] → redresser votre p ciblée dont C ≤ FV de la défausse`
- **138 · Togashi Nodamu, Soul of Togashi Kanmu** — `Battle → renvoyer p ennemie ciblée chez soi ; si action supplémentaire, source +2F`
- **139 · Togashi Saiko, Soul of Mirumoto Satoe** — `Tireless Reaction [après inclinaison de votre Monk pour payer votre Kiho] → piocher 1`
- **140 · Togashi Tozuki, Soul of Togashi Jusai** — `continu → maximum 5 Fire sur source ; tant qu’elle en a, remplacer son redressement par retrait de 1 Fire ; Battle/Open → lui donner 1 à 5 jetons Fire (+1F/+1C chacun)`
- **141 · Yamaryu** — `Battle → Personnalité ciblée +3F ou −3F ; +1H si vous défendez`
- **142 · Akodo Akeno, Soul of Akodo Senzo** — `Battle → choisir capacité imprimée d’une autre Personnalité ciblée ; son contrôleur peut la réutiliser une fois de plus ce tour ; Battle supplémentaire ?`
- **143 · Akodo Atsumamaro, Soul of Akodo Kin** — `Battle [vous attaquez] → vos Followers et Personnalités dans cette armée +1F chacun`
- **144 · Akodo Iori** — `Invest [1G] → chercher Bushido Virtue ou Tactical Strategy dans Fate ; montrer ; mettre en main ; Yu → donner Tactician permanent à votre p ciblée`
- **145 · Akodo Jirobei** — `Battle → province du champ −1PS par autre Personnalité Lion dans cette armée`
- **146 · Akodo Mushanokoji, Soul of Experienced Ikoma Hagio** — `continu → autres Personnalités attaquantes de l’armée de source +1F ; Remote Battle [ennemi au champ] → déplacer votre p ciblée de tout lieu au champ ; si déplacée, redresser son unité`
- **147 · Akodo Orinosuke, Soul of Akodo Shigo** — `Battle → p ennemie ciblée et chacun de ses Followers −3F ; source +2F`
- **148 · Akodo Satsume. Soul of Akodo Shigetoshi** — `Reaction après Equip d’un Follower sur source → piocher 1 à la fin de ce tour`
- **149 · Akodo Terumasa Soul of Akodo Tezuka** — `Battle/Open [défausser 1] → cibler Bushido Virtue dans votre défausse ; action supplémentaire pour la jouer pour une action de la fenêtre courante ; la bannir après son action`
- **150 · Akodo Yosuke, Soul of Akodo Hachigoro** — `Engage → déplacer la p ciblée du défenseur depuis tout lieu au champ et redresser son unité ? ; vous avez la première Battle ou passe`
- **151 · Ikoma Ayumu, Clan Champion - exp3** — `continu → source ne gagne pas Shadowlands ; vos Followers et Personnalités attaquants +1F, ou +2F si opposés et sans infériorité numérique ; Engage [défausser 1] → chercher Strategy non-Unique dans Fate, montrer, mettre en main`
- **152 · Ikoma Kohuri** — `Political Open → à la prochaine assignation de p ciblée d’un autre joueur ce tour, son contrôleur peut défausser 1 ; à défaut, +1H pour vous`
- **153 · Ikoma Kyoukai** — `après destruction de source à un champ → créer 2 Personnalités Samurai Scout Lion 1F/1C/2PH ; avec Recon, capacité imprimée Tireless ; Battle [détruire source] → renvoyer p ennemie ciblée chez soi ; empêcher son mouvement ultérieur ce tour`
- **154 · Ikoma Masaru - exp** — `continu → Personnalités ennemies −1F quand leur armée est en infériorité numérique ; capacité imprimée Repeatable si vous contrôlez Terrain au champ ; Battle [incliner votre Scout ciblé] → le renvoyer chez lui ? ; Tir 3`
- **155 · Ikoma Tokkai, Soul of Ikoma Tsukasa** — `Battle → incliner ou redresser carte ciblée en unité ; si vous ne contrôlez pas de Terrain, exigence de cible sans attachement`
- **156 · Kitsu Yutomo, Soul of Kitsu Yutaro** — `après résolution de votre Bushido Virtue ciblant votre p → créer Follower 2F Nonhuman Spirit Tengoku et l’attacher à cette p`
- **157 · Koukei, Claws of the Pride** — `Battle → incliner p ennemie ciblée de PH inférieur à source ; son contrôleur ne peut la cibler avec ses actions tant que source est au champ`
- **158 · Matsu Haruichi** — `Battle [incliner un Follower de source] → détruire carte ennemie ciblée sans attachement de F ≤4`
- **159 · Matsu Haruko** — `Battle → sélectionner des Followers et Personnalités ennemis, au plus le nombre de Personnalités Lion de l’armée de source ; −1F à chacun`
- **160 · Matsu Keishi, Soul of Akodo Kitaka** — `Battle → incliner p ennemie ciblée de C inférieur au nombre de Personnalités Lion dans cette armée`
- **161 · Matsu Kumiyo, Soul of Matsu Rika** — `après résolution des effets de votre Bushido Virtue Strategy ou sa défausse par effet de carte [3/tour] → source +1F`
- **162 · Matsu Nissho** — `Battle → Mêlée égale au nombre de Personnalités dans l’armée de source, +1 si l’armée cible est en infériorité numérique, +1 avec Recon`
- **163 · Matsu Shina, Soul of Matsu Nishijo** — `continu [source attaque] → +2F ; Battle → Follower ou p ennemie ciblée −F égale au PH de source ; +1H`
- **164 · Matsu Sho, Soul of Matsu Eishi** — `après recrutement → créer Personnalité Samurai Scout Lion 2F/1C/2PH`
- **165 · Matsu Suzu, Soul of Matsu Satsune** — `Battle [défausser 1] → redresser Follower ou Personnalité ciblée ; si Bushido Virtue défaussée, possibilité d’incliner carte ennemie ciblée sans attachement et de gagner 1H`
- **166 · Matsu Tayuko - exp3** — `continu → vos Heroes attaquants +1F ; Battle [défausser 1 ?] → Mêlée 3 ; si défausse, deuxième Mêlée 3 ? ; si Bushido Virtue défaussée, +1 aux deux Mêlées ; +1H`
- **167 · Aranami** — `continu → interdire d’attacher Followers ou Items à source ; Battle → interdire les capacités des cartes de l’unité de p ennemie ciblée de F totale inférieure à celle de source`
- **168 · Heichi Gengyo** — `continu → permettre capacité imprimée en Open avec coût supplémentaire incliner source et cible Follower ou Personnalité sans Follower chez un autre joueur ; Battle → Peur 4`
- **169 · Heichi Ukon** — `continu [source a 2 Weapons] → Conqueror ; Battle → Mêlée 2, +1 par unité opposée à source tant que son armée est en infériorité numérique`
- **170 · Heichi Yachi** — `Battle → Peur 3 ; limite 2/tour si source a Weapon ou son armée en infériorité numérique, 3 si les deux`
- **171 · Heichi Yuuka, Favored by the Celestial Dragon** — `Battle [incliner une Weapon de source] → incliner attachement ennemi ciblé, ou le détruire si la Weapon a été équipée durant cette bataille`
- **172 · Hoji Hikaro** — `Open → cibler p ou Holding non-Unique d’un autre joueur ; il peut perdre 1H, sinon interdire les capacités imprimées de la cible ce tour`
- **173 · Hoji Shiho, Soul of Experienced Yoritomo Sachina** — `continu → interdire la copie de cette capacité ; Political Sun Open [incliner source, XG, 1/partie] → prendre contrôle de p ciblée si coût total de son unité < X−3 ; rendre au propriétaire après la prochaine sortie de jeu de source`
- **174 · Hoji Tsai** — `Battle → déshonorer p ciblée à tout lieu ; l’incliner hors champ de bataille ; −2H à son contrôleur en Raid`
- **175 · Hoji Zainin, Soul of Yoritomo Manzo** — `Battle → incliner ou redresser carte ciblée en unité de coût inférieur à source`
- **176 · Susumu Tessai, Soul of Daigotsu Susumu** — `Political Sun Open → cibler Humain de F < H de son contrôleur ; ce joueur peut cibler et incliner une autre de ses Personnalités redressées ; sinon incliner la première`
- **177 · Tetsuo Gempachi, Soul of Sandayu** — `Battle/Open → redresser p ciblée qui a une Weapon`
- **178 · Tetsuo Nishimura, Soul of Omigawa** — `Battle → renvoyer p ennemie ciblée de F inférieure ou sans Weapon chez soi ; si elle a bougé et source a Weapon, l’incliner`
- **179 · Toku Matsune** — `Battle → déplacer votre p ciblée de tout lieu au champ ; la redresser si opposée à une Personnalité déshonorée`
- **180 · Tsuruchi Danjuro** — `après résolution de votre Tir → votre Follower ou Personnalité opposée ciblée +2F`
- **181 · Tsuruchi Jirou** — `Battle [incliner source] → incliner p ciblée de tout lieu qui n’a pas été opposée dans cette phase d’Attaque ; Raid Battle → Tir 4`
- **182 · Tsuruchi Renjiro** — `Recon Open → cibler province ; vos Tirs à ses champs +1, ou +2 et vos Personnalités +1F si un autre joueur y a Recon`
- **183 · Tsuruchi Shou** — `Battle [incliner source] → Tir 4 ; redresser source si un joueur a Recon au champ`
- **184 · Tsuruchi Yashiro, Clan Champion - exp2** — `Tireless Battle → redresser votre p opposée ciblée ; lui permettre une utilisation supplémentaire d’une capacité Tir imprimée ce tour ; ensuite la renvoyer chez elle ; Battle [incliner source] → Tir 5`
- **185 · Usagi Emao** — `Engage → mettre votre Terrain Strategy défaussé ciblé en jeu au champ, détruire les autres Terrains si nécessaire ; bannir ce Terrain après résolution de bataille ; Battle [incliner source] → Tir 2`
- **186 · Usagi Tamotsu, Soul of Usagi Heiji** — `Recon Open → cibler province ; vos Personnalités Minor Clan Alliance +1F à ses champs ce tour`
- **187 · Yoritomo Koharu, Child of Thunder** — `continu → source +1F/+1C par Weapon de source et +2F en attaque si son armée est en infériorité numérique`
- **188 · Yoritomo Minoko, Clan Champion - exp4** — `résolution de bataille → ajouter à la F totale le nombre de vos Personnalités dans cette armée ; Battle → renvoyer 1 ou 2 Personnalités ciblées chez elles ; incliner les unités qui ont bougé`
- **189 · Yoritomo Murai** — `après entrée [perdre 2H ?] → donner 1 Wealth à votre Holding ciblé ; Raid Engage → déshonorer p ennemie ciblée ; renvoyer source chez elle`
- **190 · Yoritomo Nokatsu** — `continu → vos Weapons acquièrent Battle [s’incliner] { Mêlée 3 } pendant leur tour d’entrée ; Battle [XG] → équiper votre Weapon défaussée ciblée à source`
- **191 · Yoritomo Yusako - exp** — `continu → vos Weapons dans cette armée acquièrent Battle { Mêlée 3 } ; après action de votre Weapon inclinant ou détruisant carte ennemie → sa Personnalité +2F`

### 192–291 · Personnalités (suite)

- **192 · Agasha Naname** — `entrée → −2G si vous contrôlez Dragon ; Open/Dynasty [source face visible en province, la défausser] → chercher Personnalité Tengoku dans Dynasty ; remplir province avec elle face visible`
- **193 · Agasha Uzeko, Master of Water - exp** — `Open → donner Water et Naval à votre p ciblée ; Tactical Battle → renvoyer p ciblée chez elle ; déplacer votre p ciblée de tout lieu au champ ?`
- **194 · Akashiro** — `après entrée [3G] → créer Personnalité Phoenix Dragon Channeler Shugenja Air 2C/3G/2PH avec Home Battle [s’incliner] { redresser votre Dragon ciblé } ; Battle [incliner source] → Tir 4`
- **195 · Asako Kingo** — `Sun Open [Ring dans votre défausse] → +1H`
- **196 · Asako Kudate** — `Tireless Open [détruire source] → piocher autant que d’éléments différents représentés par les Rings de toutes les défausses`
- **197 · Asako Shino - exp** — `Battle [incliner source] → cibler p attaquante ; possibilité de la renvoyer chez elle et de renvoyer source chez elle, séparément ; +1H par déplacement effectué`
- **198 · Asako Takamasu** — `continu [Ring dans une défausse, selon élément] → Air : source +1PH ; Earth : vos provinces +1PS ; Fire : source +1F/+1C ; Void : Destined ; Water : Battle { renvoyer p ciblée chez elle }`
- **199 · Asako Utamuro, Soul of Isawa Toshiji** — `Battle [incliner source, défausser Spell ou Kiho Strategy] → chaque autre joueur avec p redressée au champ peut défausser Spell/Kiho Strategy ; sinon il doit cibler et incliner une de ses Personnalités redressées au champ`
- **200 · Fujin** — `continu → Personnalités opposées à source de PH différent −1F ; Battle [Humain au champ] → défausser 1 ; piocher 1`
- **201 · Genbu** — `continu → vos Personnalités Tengoku sans votre alignement de clan coûtent −1G et vos Tengoku avec Spell ont +1F ; Battle [détruire votre Spell ciblé] → incliner p ennemie ciblée ou détruire attachement ennemi ciblé`
- **202 · Isawa Eizo, Soul of Isawa Emori** — `Battle → incliner carte ennemie ciblée sans attachement ; gagner H égal au nombre d’éléments différents dans l’armée de source`
- **203 · Isawa Haruna, Soul of Isawa Hachiko** — `Sun Open → regarder dessus de Fate ; mettre cette carte sous le paquet ?`
- **204 · Isawa Korenaga, Tsunami Legion** — `Battle → renvoyer p ciblée chez elle si C < F de source`
- **205 · Isawa Satai, Soul of Isawa Shioki** — `continu → source +1F par Spell attaché ; Battle [incliner source ou un de ses Spells] → Tir 4`
- **206 · Isawa Taji, Historian** — `début de phase Dynasty adverse [vous avez été attaqué ce tour, aucune de vos provinces détruite] → +1H ; Open → donner Air, Earth, Fire ou Water à source`
- **207 · Isawa Utaro, Soul of Isawa Uhiko** — `Tireless Moon Open → redresser source`
- **208 · Jotei, "Isawa Keiji, Master of Void" - exp** — `Tireless Battle/Open → redresser votre p inclinée ciblée ; si C ou PH inférieur à source, donner à source jeton +1F/+1C`
- **209 · Moshi Fukami** — `Battle → Tir 3 ; incliner votre Shugenja ciblé pour un second Tir 3 ?`
- **210 · Moshi Yuna, Master of Fire - exp** — `après action ciblant votre p au champ de source → annuler ses effets ; si action d’une Personnalité, Tir 4 contre elle si légal ; si d’un attachement, le détruire`
- **211 · Ryoken** — `après début de votre tour → donner à source jeton +2F/+1C`
- **212 · Shiba Ozawa** — `après entrée → chercher Ring ou Spell dans Fate et le défausser ; si Ring, piocher 1 ; si Spell, +1H`
- **213 · Shiba Sudoshi, Voice of the Masters** — `continu [vous contrôlez Shugenja Unique] → source +2F/+1C ; Reaction [incliner source avant qu’une action cible un Shugenja au même lieu] → rediriger vers source si légal`
- **214 · Shiba Tamashii, Clan Champion - exp** — `Dynasty [source dans votre défausse, défausser carte de votre province] → recruter source ; Open → source copie la F ou une capacité sans copie de capacités de votre p Tengoku ou Phoenix ciblée`
- **215 · Shiba Tensei, Soul of Shiba Denbe** — `continu → source +F égale au nombre d’éléments différents dans son armée ; Battle [au moins 2 éléments différents dans cette armée] → redresser p ciblée ; incliner carte ennemie ciblée sans attachement redressé`
- **216 · Suzaku** — `Open [source morte] → la recruter ; lui donner +1F/+1C ; +2H`
- **217 · Bayushi Atsune, Soul of Bayushi Kaukatsu** — `Political Reaction [incliner source après votre perte de H] → autre joueur ciblé perd autant`
- **218 · Bayushi Ena** — `après Battle d’un autre joueur ciblant votre Courtier au lieu de source → cet autre joueur −1H`
- **219 · Bayushi Fusa, Soul of Shosuro Adeiko** — `continu → source +2F si opposée à p de PH inférieur ; après destruction de votre p, y compris source → jeton −3F/−1C à p ciblée, plus jeton −1C si déshonorée`
- **220 · Bayushi Jurobei, Soul of Bayushi Jutsushi** — `Political Open → cibler p dont PH < C de source ; après sa prochaine assignation, la déshonorer et son contrôleur −2H`
- **221 · Bayushi Kanihime, Clan Champion - exp2** — `après entrée → défausser contenu de toutes les provinces du joueur ciblé ; remplir face visible ; Moon Open [incliner source] → incliner p ciblée ; si déshonorée, détruire ses attachements ou la détruire si elle n’en a pas ; si honorable, la déshonorer`
- **222 · Bayushi Keyuko, Soul of Soshi Komiko** — `Political Battle → incliner p ciblée de PH ≤ C de source ; si déshonorée, son contrôleur −2H`
- **223 · Bayushi Kojuro** — `continu → vos Battle considèrent p opposées à source comme déshonorées pour les tests de statut ; Battle → Mêlée 4 ; si une Personnalité détruite, possibilité de déshonorer p ciblée et d’infliger −2H à son contrôleur`
- **224 · Bayushi Nichirin, Soul of Bayushi Kwanchai** — `Reaction [incliner source avant duel de votre Scorpion] → source remplace ce Scorpion ; Home Battle [source chez elle] → renvoyer votre Scorpion ciblé chez lui ; déplacer source au champ`
- **225 · Bayushi Nitoko, Sociopath** — `Political Open → donner Expendable et Yu { joueur ciblé −2H } à votre p ciblée`
- **226 · Bayushi Shoyo, Soul of Bayushi Fujio** — `Political Reaction après gain ou perte de H d’un autre joueur → source gagne autant de F`
- **227 · Shosuro Hojatsu, Soul of Shosuro Toson** — `Sun Open [incliner source] → défausser carte en province ; remplir cette province face visible ?`
- **228 · Shosuro Korenaga** — `Engage → cibler attachement ; en Raid, le transférer à source ? ; sinon le détruire`
- **229 · Shosuro Masumi** — `Political Open [incliner source, défausser 1] → prendre Faveur hors Lobby`
- **230 · Shosuro Riiko - exp2** — `continu → provinces adverses −3PS si elles contiennent carte face visible ; Battle/Open → redresser votre autre Ninja ciblé ; lui permettre une utilisation de plus de ses Battle ce tour et d’ignorer les restrictions Raid`
- **231 · Shosuro Shigiri** — `Raid Battle → Mêlée 4 ; peut se comparer au C si la cible est une Personnalité`
- **232 · Shosuro Sora** — `Open [incliner source sauf si vous avez gagné un Raid ce tour] → incliner p ciblée ; son contrôleur peut la déshonorer et reprendre un de ses attachements en main pour la redresser`
- **233 · Shosuro Taikan, Soul of Shosuro Rokuta** — `Yu → créer chez vous Personnalité Courtier Scorpion 2C/1PH ; joueur choisi −3H`
- **234 · Shosuro Yuuko, Soul of Shosuro Rin** — `Political Open [incliner source] → cibler p honorable ; son contrôleur peut la déshonorer ; sinon l’incliner et annuler son redressement ce tour`
- **235 · Soshi Hatsue** — `Raid Battle [renvoyer source chez elle] → défausser puis bannir carte de la province ciblée du défenseur ; incliner p ennemie ciblée ?`
- **236 · Wrathful Yokai** — `entrée → −1H ; Battle → détruire carte ciblée sans attachement dans unité de p déshonorée`
- **237 · Yogo Izumo, Soul of Bayushi Shintaro** — `Political Battle/Open → incliner p déshonorée ciblée`
- **238 · Yogo Jun** — `après entrée → chaque autre joueur défausse les 3 premières cartes de son Dynasty ; source +2F en Raid et après un Raid gagné ce tour`
- **239 · Yogo Kazuko** — `après destruction de source → tous les joueurs −3H`
- **240 · Yogo Kurenai, Soul of Yogo Shidachi** — `Remote Battle → cibler deux de vos Personnalités redressées de tout lieu, dont une au champ si source absente ; échanger leurs lieux`
- **241 · Yogo Suiken** — `Battle → déshonorer p ciblée ; si elle défend, province du champ −PS égale à son C`
- **242 · Ide Igo, Caravan Master - exp** — `après entrée → chercher Holding moins cher dans Dynasty et mettre en jeu incliné sans coût ; Open [incliner source] → piocher 1 ; défausser 1`
- **243 · Ide Jegu, Soul of Ide Eien** — `Tireless Reaction après action Political d’un autre joueur → redresser votre p ciblée`
- **244 · Iuchi Sotan** — `Engage [2G] → créer Item Meishodo Expendable +1F/+1C et l’attacher à votre p ciblée ; le détruire en fin de tour`
- **245 · Iuchi Ukiyobi, Tsunami Rider** — `Battle → renvoyer p ennemie ciblée chez elle ; si vous contrôlez Terrain, empêcher ses mouvements suivants`
- **246 · Moto Akhutai, Soul of Shinjo Katsuo** — `Battle → redresser votre Follower ciblé ; action supplémentaire ?`
- **247 · Moto Budan, Soul of Utaku Gyonwan** — `Engage [source opposée] → +3H ; Battle → renvoyer p ennemie ciblée chez elle si F totale d’unité < 2 × PH de source ; incliner son unité après mouvement`
- **248 · Moto Lian-Jiang, Soul of Moto Jeng-Yun** — `Reaction après fin des manœuvres de Cavalerie → assigner p redressée ciblée d’un autre joueur à un champ où elle sera opposée, même si elle est ailleurs que chez elle`
- **249 · Moto Khubilai** — `Battle [incliner source ou un de ses Followers] → Tir égal à la F de la carte qui a payé`
- **250 · Shinjo Inejiro, Soul of Shinjo Hwarang** — `Battle [source opposée] → incliner ou redresser p ciblée`
- **251 · Shinjo Koyo, Soul of Shinjo Yasoma** — `Battle → prendre contrôle du Terrain ciblé`
- **252 · Shinjo Masahiro, Soul of Shinjo Dak-ho** — `Battle → créer Personnalité Samurai Scout Cavalry Unicorn 2F/2C/2PH ; la bannir après fin de cette bataille`
- **253 · Shinjo Nobunaga - exp2** — `avant de jouer Terrain quand source au champ → empêcher la destruction des autres Terrains par l’entrée ; Battle → Tir 4`
- **254 · Shinjo Nori, Soul of Shinjo Hansu** — `Tactical Battle [défausser 1] → p ciblée ±F égale à la FV de la défausse ; renvoyer source chez elle ?`
- **255 · Shinjo Oikazu** — `continu → p opposées à source −1F quand leur armée est en infériorité numérique`
- **256 · Shinjo Saeki, Clan Champion - exp3** — `continu → les effets adverses ne peuvent détruire vos Terrains au champ de source ; Battle → incliner attachement ou p Infantry ciblée ; détruire la cible si sans attachement ; +2H`
- **257 · Shinjo Senko** — `Battle [source opposée ou Recon] → déplacer votre p ciblée depuis tout lieu au champ`
- **258 · Shinjo Tsubomi, Soul of Shinjo Tsuburo** — `avant ciblage de votre p par Mêlée ou Tir [incliner source] → rediriger vers source si légal`
- **259 · The Blessed Herd - exp** — `continu → source ne peut être déshonorée ni équipée ; avant destruction de votre carte dans cette armée par action d’un autre joueur [mélanger source dans Dynasty] → annuler la destruction`
- **260 · Utaku Chikaze, Soul of Utaku Liu-Xeung** — `Engage → Follower ou p ennemie ciblée −F égale au PH de source`
- **261 · Utaku Haniko** — `continu [source attaque et est opposée] → source +1F et son Tir imprimé +1 ; Battle → Tir 2 ; +1H si une Personnalité de PH inférieur est détruite`
- **262 · Utaku Sakiko - exp3** — `continu [source attaque] → amplifier de 1 vos gains de H en bataille à son champ ; Tireless Battle → redresser votre Paragon opposé ciblé ; p ennemie ciblée −F égale au PH de ce Paragon ?`
- **263 · Utaku Saori** — `après gain de H en tant qu’attaquant → Follower ou p ennemie ciblée −F égale au gain`
- **264 · Utaku Taisuke, Soul of Utaku Takai** — `continu → source +1F par Personnalité Cavalry de son armée ; Home Battle → déplacer votre Cavalry ciblée de tout lieu au champ si elle y sera opposée`
- **265 · Utaku Toki** — `continu → vos Personnalités Cavalry attaquantes opposées dans l’armée de source +1PH ; Battle → Tir égal au PH de source ; +1H`
- **266 · Utaku Yugana** — `Battle [incliner source] → Tir 3 ; si source n’est plus opposée, la renvoyer chez elle et la redresser pendant le mouvement ?`
- **267 · Utaku Yukika, Soul of Utaku Yanai** — `Battle → Follower ou p ennemie ciblée −2F ; si F désormais à 0, l’incliner et +2H`
- **268 · Air Dragon - exp4** — `continu → source ne peut attacher Follower/Item, être déshonorée ou gagner un alignement ; Tireless Open → reprendre votre Kiho ou Spell défaussé ciblé en main face visible ; le bannir en fin de tour`
- **269 · Akaru no Oni** — `entrée → −5H ; Sun Open → cibler p dont coût d’unité ≤ GP du Stronghold de son contrôleur ; incliner l’unité`
- **270 · Akuma no Kenzoku** — `entrée → −3H ; continu → vos provinces −3PS`
- **271 · Chuda Jomei** — `entrée → −2H ; Open → donner Shadowlands à Humain ciblé`
- **272 · Earth Dragon - exp3** — `continu → source ne peut attacher Follower/Item, être déshonorée ou gagner un alignement ; Open [incliner votre p ciblée] → toutes les provinces ±PS égale au C imprimé de cette p`
- **273 · Fire Dragon - exp4** — `continu → source ne peut attacher Follower/Item, être déshonorée ou gagner un alignement ; Battle [détruire votre carte redressée ciblée de cette armée] → détruire carte ennemie ciblée sans attachement`
- **274 · Gekko, Soul of Gozu** — `Battle → détruire Terrain ciblé ; si vous défaussez 1, chercher Terrain dans Fate, montrer ; prendre Battle supplémentaire pour jouer ce Terrain si légal, sinon le défausser`
- **275 · Genjiro** — `Sun Open [incliner source] → cibler p inclinée ; permettre à source de rester inclinée ; tant qu’elle l’est, annuler redressement de la cible et donner à tous Open [6G] { détruire un Genjiro }`
- **276 · Hirotaka, Soul of Hitofu** — `Battle [armée de source en infériorité numérique] → incliner unité de p ennemie ciblée`
- **277 · Ibuki, Soul of Tsukotu** — `entrée → −1H ; Battle [détruire source] → incliner Samurai ennemi ciblé sans attachement`
- **278 · Jurobei, Soul of Osami** — `entrée → +2H ; après destruction par action d’un autre joueur → ce joueur −7H`
- **279 · Kincho the Seventh, Soul of Kincho the Sixth** — `Home Battle → redresser tous les Followers du Commander ou Tactician ciblé`
- **280 · Kyoso no Kenzoku** — `entrée → −2H et détruire un de vos Holdings ou Personnalités ; Battle [incliner source] → Tir 5`
- **281 · Magohachi** — `Battle → Peur 2, +2 par Weapon de source`
- **282 · Naka Kansaku, Grand Master of the Elements** — `continu → source ne peut être déshonorée ni gagner d’alignement ; Open → copier capacité sans copie de capacités du Ring ou Spell ciblé ayant un élément`
- **283 · Okudo, Ogre Bushi** — `entrée → −3H ; Battle → Peur 3`
- **284 · Pekkle no Oni** — `entrée → +3H ; après destruction → −10H non annulable ; Political Sun Open [incliner source] → +1H`
- **285 · Ruru** — `Open → donner à source Air, Earth, Fire, Void ou Water`
- **286 · The Starved** — `entrée → −2H ; continu → source n’attache pas de cartes et +1F par Follower et Personnalité qui lui est opposé ; Battle → Peur 4`
- **287 · Void Dragon - exp4** — `continu → source ne peut attacher Follower/Item, être déshonorée ou gagner un alignement ; Repeatable Battle [défausser 1] → Follower ou p ennemie ciblée −F égale à la FV de la défausse`
- **288 · Water Dragon - exp4** — `continu → source ne peut attacher Follower/Item, être déshonorée ou gagner un alignement ; après mouvement d’une Personnalité par action → la déplacer ailleurs`
- **289 · Yopparai, Last of the Seppun** — `après entrée → source reçoit 2 jetons Sake +1F ; après assignation → +1 Sake ; après début de votre tour → retirer 1 Sake`
- **290 · Yotsu Mikaeru, Soul of Yotsu Dagurasu** — `Battle [incliner source] → Tir 5 ; +2H si un Nonhuman est détruit`
- **291 · Yutao, Soul of Yung** — `après entrée d’un de vos Rings [incliner source] → chercher Ring dans Fate ; montrer ; mettre en main`

### 292–342 · Followers et Items

- **292 · Ashigaru Levy** — `Equip → piocher 1 en fin de ce tour ? ; continu → source +1F par Farm contrôlée`
- **293 · Bounty Hunter** — `Battle → incliner attachement ou p déshonorée ciblée`
- **294 · Brothers in Arms** — `Equip → chercher Brothers in Arms dans Fate et défausse ; montrer ; mettre en main`
- **295 · Command Staff** — `continu → Personnalité porteuse a Tactician`
- **296 · Disciplined Recruits** — `continu → source +1F par Barracks contrôlée`
- **297 · Fresh Recruits** — `continu → source +1F par autre Ashigaru dans cette unité`
- **298 · Front Line Fodder** — `après inclinaison de source par Peur → détruire source`
- **299 · Hunting Tiger** — `continu [source redressée au champ] → ajouter défausser 1 au coût des Battle des autres joueurs ; Battle → Peur 3`
- **300 · Ichiro Yojimbo** — `Equip → créer et attacher Follower 1F à votre Personnalité porteuse`
- **301 · Legion of the Khan** — `continu → Peur, Mêlée et Tir ciblant source −2 en puissance ; Battle → Tir 3`
- **302 · Maidens of the Wind** — `continu → attacher seulement à p Cavalry ; Battle → Follower ou p ennemie ciblée −F égale au PH de la Personnalité porteuse ; +1H`
- **303 · Ninja Genin - exp** — `Engage → défausser le dessus du Dynasty du défenseur ; Raid Battle → Tir 4`
- **304 · Opportunistic Ronin** — `Battle → détruire Terrain ciblé`
- **305 · Shinjo Outriders** — `Battle → Tir 2, ou 3 avec Recon`
- **306 · Sparrow Clan Aide** — `entrée → +1H ; Political Battle → incliner ou redresser p ciblée de PH < PH de la Personnalité porteuse`
- **307 · Spirit Legion** — `continu → empêcher que Strategies ou Tirs ciblent source`
- **308 · Traveling Ronin** — `Battle/Open [XG] → équiper source depuis la main à votre p ciblée ; en fin de ce tour, reprendre en main si encore en jeu ?`
- **309 · The Twelve Ronin** — `Battle → Tir 3 ; autre Battle [incliner source] → Tir 3`
- **310 · Utaku Trainee** — `après gain de H par action durant une bataille au champ de source → source +1F ; Battle [incliner source] → Tir égal à sa F`
- **311 · Veteran Advisor** — `Battle → piocher 1`
- **312 · Wandering Budoka** — `Equip → piocher 1 par joueur ayant perdu une province cette partie ; continu → source +2F par province que vous avez perdue cette partie`
- **313 · Bajozutsu** — `Battle [incliner source] → Tir 3 comparé à la F imprimée de la cible, non combinable et de puissance fixe ; −1H`
- **314 · Blade of Champions** — `avant qu’une Battle cible carte de cette unité [incliner source] → rediriger vers une autre de vos cartes si légal`
- **315 · Blade of Hubris** — `avant fin de votre tour → si p porteuse assignée ce tour, +1H et jeton +1F à source ; sinon −1H`
- **316 · Churetsu** — `entrée → autres joueurs −2H ; continu → porter seulement sur Scorpion et source +1F par Personnalité Scorpion que vous contrôlez ; après assignation du porteur → défausser carte ciblée en province ; remplir face visible si la cible était à vous`
- **317 · Clan Standard** — `continu → vos Personnalités de votre alignement au champ de source +1F ou +2F si elles ont un Follower`
- **318 · Emma-O's Amulet** — `Sun Open [détruire source] → le propriétaire de p morte non-Unique ciblée dans une défausse la recrute sans coût`
- **319 · Enginoshi** — `entrée → +2H ; continu → attacher seulement à Unicorn et source +1F par Unicorn que vous contrôlez ; après manœuvres de Cavalerie → assigner le porteur à un champ ?`
- **320 · Excellent Armor** — `après action adverse ciblant carte de cette unité [détruire source] → annuler la destruction de la Personnalité porteuse par cette action`
- **321 · Flawless Tetsubo** — `Battle → p ennemie ciblée −2F ; cibler et détruire son Armor ? ; incliner p si F désormais à 0`
- **322 · Fubatsu No-Dachi** — `Battle [incliner source] → détruire carte ennemie ciblée sans attachement de coût ≤6G`
- **323 · Golden Obi of the Sun Goddess - exp2** — `avant destruction de p porteuse [bannir source] → annuler la destruction ; Battle [incliner source] → 1 ou 2 Personnalités ciblées −3F ; détruire celles qui sont Shadowlands et dont F tombe à 0`
- **324 · Kaiu Ono** — `Battle [incliner source] → Mêlée égale à F de p porteuse`
- **325 · Keitaku** — `entrée → +2H ; continu → attacher seulement à Phoenix et source +1F par Phoenix contrôlé ; une fois par tour, autoriser capacité Kharmic de règle sans coût et sur carte non-Kharmic`
- **326 · Latest Fashions** — `continu → limiter à 1 Kimono par Personnalité ; après action Political de la Personnalité porteuse ou qui la cible → +1H`
- **327 · Lessons from Kuro** — `Sun Open [p porteuse de C ≥4, l’incliner] → piocher 1`
- **328 · Maga-yari** — `continu → empêcher transfert de source ; Equip sur Kensai ou Paragon → −3G`
- **329 · Magistrate's Justice** — `Battle [incliner source] → Peur 4 ; si p déshonorée inclinée, p porteuse +2F`
- **330 · Megumi** — `entrée → +2H ; continu → attacher seulement à Crane et +1F par Crane contrôlé ; avant défausse de Faveur comme coût ou effet, possibilité d’incliner source à la place, coût considéré payé`
- **331 · My Father's Blade** — `entrée → +1H ; continu → attacher seulement à Samurai ; Battle [incliner source] → redresser p porteuse`
- **332 · Nobori Raiu** — `entrée → +2H ; continu → attacher seulement à Minor Clan Alliance et +1F par Personnalité Minor Clan Alliance que vous contrôlez ; avant segment de Combat au champ de source → première Battle ou passe pour vous`
- **333 · Oni-Daikyu** — `Battle [incliner source] → Tir 3 ; autre Battle [détruire source] → détruire Follower ennemi ciblé ou p ennemie ciblée sans Follower, de F > F de p porteuse`
- **334 · Ronin Blade** — `Battle [incliner source] → Mêlée 3 ; si une Personnalité est détruite, détruire source`
- **335 · Seppun Blade** — `Battle [incliner source et défausser 1 sauf si p porteuse opposée] → piocher 1`
- **336 · Shinjo Daikyu** — `Equip sur Cavalry → −1G ; Battle [incliner source] → Tir 4`
- **337 · Shinrai** — `entrée → +2H ; continu → attacher seulement à Lion et +1F par Lion contrôlé ; après assignation de p porteuse → donner Discipline 0G à une Strategy dans votre défausse`
- **338 · Shisou-maru Blade** — `avant destruction par effet de carte d’un autre joueur [1/tour] → annuler cette destruction`
- **339 · Suryn** — `entrée → +2H ; continu → attacher seulement à Dragon et +1F par Dragon contrôlé ; avant votre pioche [1/tour] → regarder le dessus de Fate ? puis le mettre en dessous ?`
- **340 · Tetsumon Blade** — `Battle [incliner source] → Mêlée 4 ; Remote Battle → déplacer p porteuse au champ ; incliner source si cette p ne s’y est pas assignée`
- **341 · Weapon Rack** — `Equip → créer Item Weapon One-Handed +1F/+1C et l’attacher à votre p ciblée ?`
- **342 · Yuruginai** — `entrée → +2H ; continu → attacher seulement à Crab et +1F par Crab contrôlé ; si l’armée de p porteuse est en infériorité numérique, empêcher les actions adverses de la déplacer ou d’incliner les cartes de son unité`

### 343–370 · Rings et Spells

- **343 · Ring of Air** — `jouer après résolution dans une phase de 3 Kiho, 3 Spell ou 3 actions Favor de cartes non-Wind, de titres distincts dans le groupe ; Battle/Open [incliner source] → redresser p ciblée, ou son unité si Ring en jeu`
- **344 · Ring of Earth** — `jouer après bataille à votre province si province et armée survivent et si les deux camps ont été présents simultanément ; Reaction [incliner source ou défausser le Ring de la main] → avant déplacement ou destruction de votre p ciblée par Battle, annuler cet effet`
- **345 · Ring of Fire** — `jouer après ≥3 Personnalités détruites par vos actions dans une phase ; Battle [incliner source, détruire votre p redressée ciblée de F totale d’unité maximale dans son armée] → chef ennemi cible et détruit sa p de F totale d’unité maximale dans son armée`
- **346 · Ring of the Void** — `jouer si aucune autre carte en main, puis piocher 2 ; Open [incliner source ou défausser le Ring de la main] → piocher 1 ; défausser 1 sauf si Ring en jeu`
- **347 · Ring of Water** — `jouer après ≥3 Personnalités déplacées par vos actions dans une phase d’Attaque ; Reaction après manœuvres de Cavalerie [incliner source] → assigner votre p redressée ciblée à un champ, ou 2 si Ring en jeu`
- **348 · Call the Inferno** — `Battle [incliner source] → porteur +4F ; autre Battle [incliner source] → Tir 4, peut cibler p avec Followers si porteur Fire`
- **349 · Dance of the Kami** — `Battle [incliner source] → nommer un élément ; redresser toutes les cartes de cette armée ayant cet élément ; Personnalités correspondantes +1F`
- **350 · Divide Into Ash** — `continu → Shugenja porteur +2F ; Battle [incliner source] → Mêlée égale au C du porteur, +1 si Earth, +1 si cible Shadowlands`
- **351 · Ember's Final Fire** — `continu [porteur Fire] → porteur +1F ; Battle [incliner source] → détruire attachement ennemi ciblé`
- **352 · Entreat Kyufoki** — `Invest [1G] → +1H ; Battle [incliner source] → incliner carte ennemie ciblée sans attachement ; la détruire si c’est un attachement et porteur Earth`
- **353 · Erosion** — `continu [porteur Water] → provinces des autres joueurs −1PS ; après action ayant déplacé p au champ → cette p −4F`
- **354 · Fierce Blood of the Earth** — `continu → Shugenja porteur a Shadowlands ; Battle [incliner source, incliner ou détruire votre p ciblée] → porteur +F égale à la F ou au C de la cible ; −2H`
- **355 · Heaven Has No Justice** — `Open [incliner source] → cibler p ; obliger son contrôleur à vous attaquer ce tour ; vous assigner cette p à sa place avant fin des manœuvres de Cavalerie ; durant les batailles de l’attaque, si p est Shadowlands et opposée, réattribuer sa F à votre armée ; −2H ; bannir source ; redresser p avant fin de cette phase d’Action`
- **356 · Isora's Call** — `continu → Shugenja porteur a Naval ; Battle [détruire source] → déplacer p ciblée de tout lieu au champ si elle y sera opposée ; la redresser si vous ne la contrôlez pas`
- **357 · Jade Embrace** — `Battle [incliner source] → retirer les capacités de p ciblée ; fixer sa F à 0 si porteur Earth ; si cible Oni, la détruire ainsi que source`
- **358 · Jade Sun's Judgment** — `Battle [incliner source] → Tir 4 ; Open [incliner et détruire source] → détruire carte Shadowlands ciblée ; +2H`
- **359 · Might of the Kami** — `continu → porteur +1F par élément distinct parmi vos cartes et +1F s’il est Void ; Open [incliner source] → cibler p adverse ; +3H après son prochain événement parmi assignation en attaque ou destruction ce tour`
- **360 · Obsidian Moon's Insight** — `Moon Open [incliner source et son Shugenja, détruire source sauf si paquet à vous] → regarder les C du porteur premières cartes du paquet ciblé ; en défausser 1 ; remettre les autres dans le même ordre`
- **361 · One Virtue and Seventy Faults** — `Sun Open [incliner porteur, détruire source] → regarder en haut de Fate autant de cartes que de Personnalités déshonorées des autres joueurs ; prendre 0 à 2 en main ; remettre le reste dans l’ordre choisi`
- **362 · Scouring Flood** — `continu → porteur +2F ; Battle [incliner source] → renvoyer p défendante ciblée chez elle`
- **363 · Searing Siege** — `Repeatable Battle [défausser 1] → Tir égal au maximum entre FV défaussée et C du porteur`
- **364 · Seeking the Way** — `Battle [incliner porteur] → renvoyer porteur et p attaquante ciblée chez eux ; +2H`
- **365 · Servitors of Stone** — `Battle [incliner source] → redresser carte ciblée en unité`
- **366 · Suitengu's Wrath** — `continu → attacher seulement à Shugenja Air ou Water ; Battle [incliner source] → renvoyer p ennemie ciblée chez elle ; détruire source pour infliger à cette province −PS égale au C du porteur ?`
- **367 · Tadaka's Mirror** — `avant destruction de votre Shugenja en défense par action d’un autre joueur [bannir source] → annuler cette destruction ; +2H`
- **368 · The Kami's Whisper** — `Political Sun Open [incliner porteur] → déshonorer p ciblée de C ≤ C du porteur ; ignorer la limite de C si porteur Air`
- **369 · Touch of the Infinite** — `Battle [incliner porteur, réduire son C à 0] → réduire le C de p attaquante ciblée du C perdu par le porteur`
- **370 · Voice of the Heavens** — `continu [vous contrôlez Personnalité Tengoku] → porteur +1C ; Battle [incliner source] → Tir égal au C du porteur`

### 371–481 · Strategies

- **371 · 1,000 Cuts Technique** — `Battle [cibler votre Kensai redressé, incliner 2 de ses Weapons] → détruire p ennemie ciblée`
- **372 · A Game of Dice** — `Sun Open [3G] → piocher 2 cartes supplémentaires en fin de votre tour`
- **373 · Again!** — `Battle → redresser votre Kensai ciblé et ses Weapons ; leurs Battle peuvent servir une fois de plus ce tour ; Battle supplémentaire ?`
- **374 · Alert the Guard** — `Open → votre Hero ciblé peut s’assigner même incliné ; il gagne Elite et ses Followers aussi`
- **375 · Ancient Feud** — `Terrain → plafonner PS de la province du champ à sa PS imprimée`
- **376 · Archer's Position** — `Terrain → vos Tirs +1 de puissance ; Tirs des autres joueurs −1`
- **377 · Asceticism** — `continu → premier Equip de règle de chaque autre joueur chaque tour : attachement ciblé +2G jusqu’à son entrée ; Open → mettre cet Edict en jeu ; défausser vos autres Edicts en jeu`
- **378 · Assigning Blame** — `après destruction de votre p [cibler votre Courtier redressé] → déshonorer p ciblée ; son contrôleur −3H, perte non réductible mais annulable`
- **379 · As the Breakers** — `Battle [incliner votre Monk ou Shugenja ciblé] → incliner p ennemie ciblée de C inférieur ; renvoyer votre Personnalité chez elle ?`
- **380 · Avoid Fate - exp** — `avant résolution d’Event → mélanger l’Event dans le paquet du propriétaire à la place ; remplir la province face visible ; après ciblage de votre p à un champ par Mêlée ou Tir → annuler l’attaque`
- **381 · Banish All Shadows** — `Sun Open [incliner votre Monk ou Shugenja ciblé] → regarder les 4 premières cartes de Fate ; en mettre 1 en main ; mélanger Fate`
- **382 · Battlefield of Shallow Graves** — `Terrain → doubler les gains de H du chef ennemi avant application ; avant résolution, fixer la F de chaque Personnalité de l’armée ennemie à la moitié de sa F courante, arrondie au supérieur`
- **383 · Brash Hero - exp** — `Moon Open → donner à p redressée ciblée d’un autre joueur +2F, Expendable et Hero ; obliger son contrôleur à déclarer une attaque ce tour et à l’assigner si possible`
- **384 · Breach of Etiquette** — `Open → chaque joueur ciblé au H maximal perd 5H ; bannir source`
- **385 · Brothers in Battle** — `Battle/Open → cibler 2 ou 3 de vos Paragons ou Samurai ; chacun a +1F et Battle { Tir 4 } tant qu’il partage une armée avec une autre cible`
- **386 · Buoyed by the Kami** — `Absent Battle [unités ennemies au champ] → déplacer votre Monk ou Shugenja redressé ciblé de tout lieu au champ ; s’il est Water, déplacer une autre de vos Personnalités ciblées au champ et redresser son unité si déplacée ?`
- **387 · Brilliant Victory - exp** — `après résolution d’une bataille où vous avez détruit armée ou province → piocher 1 ; +2H ; Open → mettre cet Edict en jeu ; défausser vos autres Edicts`
- **388 · Contentious Terrain** — `Terrain → vos Personnalités au champ +1F`
- **389 · Courage - exp** — `Battle → choisir pénalités de F, retour chez soi ou inclinaison ; jusqu’à fin de bataille, annuler futurs effets choisis des cartes des autres joueurs sur vos cartes en unités menées par Samurai honorables`
- **390 · Covert Attack** — `Engage → première Battle ou passe pour l’attaquant ; lui donner Recon à cette province si son armée contient Ninja ou Scout`
- **391 · Dangerous Reconnaissance** — `Sun Open Recon [cibler votre Ninja ou Scout redressé et une province] → piocher 1 ; en fin de tour, piocher 1 de plus si vous avez détruit cette province par résolution de bataille`
- **392 · Decisive Duel** — `Iaijutsu Battle → votre Samurai redressé ciblé défie p ennemie ciblée ; gagnant +4H ; détruire perdant`
- **393 · Directed Fire** — `Battle [incliner votre Follower ciblé] → détruire carte ennemie ciblée sans attachement, forcément Personnalité sauf si Follower attaché à Commander`
- **394 · Distractions in Court** — `après annonce d’action d’un autre joueur [incliner votre Courtier ou Magistrate ciblé] → réduire toutes les pertes de H de 5 jusqu’à fin de l’action ; Open [Faveur] → incliner p ciblée`
- **395 · Draw Your Blade** — `Battle → incliner carte ennemie ciblée sans attachement ; autre Battle [déshonorer votre p ciblée] → incliner carte ennemie ciblée`
- **396 · Duty** — `avant destruction de votre p par effet de carte d’un autre joueur [détruire votre autre Samurai honorable ciblé au même lieu] → annuler la première destruction`
- **397 · Factionalism** — `Open → réduire de 1 les gains et pertes de H issus d’actions ce tour ; autre Open → cibler 2 Personnalités de même contrôleur ; empêcher leur assignation ou mouvement vers un même champ ce tour`
- **398 · Fall Back!** — `Battle → renvoyer votre p ciblée chez elle ; pendant le mouvement, redresser son unité ; redresser une autre de vos unités de tout lieu ?`
- **399 · Fighting Unrestrained** — `Battle [XG, cibler votre p redressée] → si Kensai, équiper Weapon ciblée de votre défausse sur elle ? ; cibler et renvoyer p ennemie ayant moins de Weapons chez elle ?`
- **400 · Final Duty** — `Battle [F totale de votre armée < F totale de l’armée ennemie] → Tir 6`
- **401 · Flanking Action** — `Battle [armée ennemie en infériorité numérique, incliner votre Samurai ciblé] → chef ennemi cible et détruit une de ses Personnalités de cette armée`
- **402 · Flee the Darkness** — `après ciblage de votre p par Battle d’un autre joueur [incliner votre Monk ou Shugenja ciblé] → annuler effets de l’action`
- **403 · Flooded Pass** — `Terrain → capacité du Terrain avec Absent ; province +2PS par Personnalité attaquante`
- **404 · Forced Conscription** — `Open → montrer les 4 premières cartes de Fate ; équiper un Follower parmi elles sur votre p ciblée à −G égale à sa F ? ; défausser les autres cartes ; si votre p est Commander, piocher 1`
- **405 · From Every Side** — `Battle → modifier PS de la province du champ : +2 par unité en défense ou −1 par unité en attaque`
- **406 · Game of Sincerity** — `Political Battle [déshonorer votre p redressée ciblée] → déshonorer p ennemie ciblée ; son contrôleur −2H ; les deux Personnalités contribuent 0F à la résolution de cette bataille`
- **407 · Grateful Reward** — `Engage → créer Follower Ashigaru Cavalry 1F et l’attacher à votre Samurai ciblé ; si Paragon, +2H et piocher 1`
- **408 · Greater Sacrifice** — `Battle [détruire votre Samurai redressé ciblé] → détruire p ennemie ciblée si F de son unité ≤ F de l’unité de votre Samurai sacrifié + (PH du Samurai si honorable, sinon 0)`
- **409 · Guided by Honor** — `Absent Battle → déplacer votre Paragon redressé ciblé de tout lieu au champ si opposé à l’arrivée ; s’il a bougé, cibler et incliner p ennemie de PH ≤ celui du Paragon ?`
- **410 · Heart of Honor** — `Battle/Open → redresser votre p ciblée ; si Battle et PH ≥3, cible +2F et vous +1H`
- **411 · Hired Killer** — `Open [XG] → détruire p ciblée dont coût d’unité total = X−2 ; −3H`
- **412 · Honesty** — `Open → cibler votre Samurai ; +1H, ou +PH imprimé si votre H ≤9 ; Battle/Open → cibler votre Samurai honorable ; le redresser après phase si aucune de vos Political ne l’a ciblé pendant la phase`
- **413 · Honor** — `Political Reaction avant coût de Faveur d’une action → cibler votre Samurai honorable redressé pour payer le coût à la place`
- **414 · Imperial Decree** — `Battle [vous avez Faveur] → renvoyer p ennemie ciblée chez elle ; défausser Faveur pour +2H ?`
- **415 · Inexplicable Challenge** — `Political Battle [cibler votre Courtier à tout lieu] → incliner carte ennemie ciblée sans attachement ; joueur ciblé ±2H`
- **416 · Infamous Strike** — `Political Battle → incliner p ennemie déshonorée ciblée ; son contrôleur −2H ; choisir joueur, chacune de ses Personnalités +1F ou chacune −1F`
- **417 · Ingenuity** — `Sun Open [cibler votre Magistrate redressé] → déshonorer 1 ou 2 Personnalités ciblées ; piocher 1 supplémentaire à fin du tour`
- **418 · Inspiring Presence** — `Focus si votre p perd → renvoyer gagnant chez lui ; empêcher son mouvement ce tour ; Battle [cibler votre Hero en armée en infériorité numérique] → Follower ou p ennemie ciblée −F égale à F du Hero`
- **419 · Justly Earned Victory** — `Battle [cibler votre p] → renvoyer p ennemie ciblée de F inférieure ou qui a moins d’attachements chez elle ; autre Battle → annuler bonus et malus actuels de F issus d’actions au champ`
- **420 · Knife in the Darkness** — `Battle → renvoyer votre Ninja ciblé et p ennemie ciblée chez eux, mouvements non annulables ; les incliner tous deux`
- **421 · Lakeside Retreat** — `Terrain avant résolution → redresser un Follower ou une Personnalité`
- **422 · Lies, Lies, Lies... - exp** — `Open [votre H sous sa valeur de départ] → +4H ; bannir source ; autre Open → détenteur de Faveur la défausse et perd 2H`
- **423 · Lonely Battlefield** — `Terrain → Personnalités sans Followers −2F ; Commanders +1F`
- **424 · Machinations** — `Open [3G ou Faveur, défausser 1] → piocher 2 ; payer 1H ou incliner votre Courtier ou Merchant ciblé pour faire gagner ou perdre 2H au joueur ciblé`
- **425 · Marshal the Ranks** — `Battle → redresser 1 ou 2 de vos Followers ciblés ; permettre une utilisation de plus des capacités ce tour aux Followers redressés attachés à Commander ?`
- **426 · Mountains of the Phoenix** — `Terrain avant résolution → dans l’ordre choisi, attaquant puis défenseur ou inversement ciblent chacun une de leurs Personnalités au champ et détruisent son unité`
- **427 · No Hiding Place** — `avant ciblage d’un Tir d’action [vous attaquez] → Tir −1 de puissance ; permettre de cibler Follower ou Personnalité sans Follower chez le défenseur`
- **428 · No Quarter** — `Battle [2G, vous attaquez] → redresser puis déplacer au champ 1 ou 2 Personnalités ciblées d’un autre joueur depuis tout lieu ; après qu’une action d’un autre joueur renvoie une de ses p chez elle → détruire carte sans attachement dans son unité`
- **429 · Oath of Vengeance** — `après phase d’Attaque non-Raid où vous défendiez → déclarer attaque supplémentaire contre l’attaquant ; limiter vos assignations à 1 Hero, lui donner +3F et empêcher ses mouvements par actions des autres joueurs`
- **430 · Okura is Released** — `avant résolution d’une action Peur → ses effets détruisent aussi les cartes qu’ils viennent d’incliner`
- **431 · Only the Wind** — `Open → cibler p redressée d’un autre joueur ; créer attaque Raid ; imposer au contrôleur d’assigner cette p à la défense du champ et interdire d’y assigner d’autres Personnalités ; après bataille, si gagnée, détruire la cible et perdre la moitié de votre H de départ, arrondie au supérieur`
- **432 · Opening the Heart's Door** — `Open → mettre ce Kata en jeu et défausser vos autres Kata ; autre Open [incliner source, 3G] → mettre Ring ciblé de votre main en jeu ; l’exclure du décompte d’Illumination tant qu’il reste en jeu ; le reprendre en main après début de votre prochain tour`
- **433 · Outer Walls** — `Absent Battle → province +3PS ; après choix de cible d’un Tir → Tir −2 de puissance`
- **434 · Overconfidence** — `après bonus de F à p dont l’ampleur ≥ C imprimé → l’incliner ; empêcher son redressement au début du prochain tour de son contrôleur`
- **435 · Phantom Blade Kata** — `Open → mettre ce Kata en jeu et défausser vos autres Kata ; Sun Open [défausser 1] → créer Weapon Item One-Handed Spirit +2F et équiper votre p ciblée`
- **436 · Preserve Your Forces** — `après action d’un autre joueur ciblant votre p à un champ où vous avez Commander → transférer ≥1 de ses Followers à une autre de vos Personnalités de tout lieu`
- **437 · Reckoning of Steel** — `Iaijutsu Open → votre Samurai redressé ciblé défie p ciblée d’un autre joueur ; si refus, déshonorer la cible et +3H pour vous ; si duel, détruire perdant et +2H au gagnant`
- **438 · Reject Conflict** — `Battle → annuler les bonus ou les malus actuels de F de p ciblée ; autre Battle → renvoyer votre p redressée ciblée et p ennemie ciblée chez elles`
- **439 · Reinforce the Gates** — `avant résolution Engage → l’annuler ; Absent Battle → déplacer p non opposée ciblée vers un champ où elle sera opposée`
- **440 · Rend the Soul** — `Focus → faire passer FV de source à 5 ; si vous gagnez le duel, vous perdez à la place, l’autre perdant aussi ; Battle → votre p ciblée +5F ; à résolution, remplacer victoire de son armée par égalité`
- **441 · Rout** — `Battle [1G] → renvoyer p ennemie ciblée chez elle ; détruire un de ses attachements si présent`
- **442 · Running Battle** — `Battle [cibler votre Scout] → p ennemie ciblée −4F ; avec Recon, cibler un de ses attachements et le mettre dans la main de son propriétaire ? ; renvoyer votre Scout chez lui ?`
- **443 · Seeking the Truth** — `Recon Engage [cibler votre Scout redressé et cette province] → reprendre une Battle Strategy non-Unique de votre défausse en main ; après bataille, défausser 1 au hasard si vous n’avez détruit ni la province ni une armée`
- **444 · Shadowlands Sickness** — `Battle/Open → incliner p Shadowlands ciblée`
- **445 · Shameful Death** — `Battle [cibler votre Magistrate redressé] → fixer à 0 la F de p ennemie déshonorée ciblée ; votre Magistrate gagne la F ainsi perdue`
- **446 · Silence, Fool!** — `Open [1G] → défausser Edict ou Kata en jeu ; après pioche d’un joueur par action [pas d’autre copie déjà utilisée en réaction à cette action, cibler votre p redressée] → ce joueur défausse 2`
- **447 · Soul's Sacrifice** — `Maho Battle [cibler votre Humain redressé de PH ≥3] → lui donner Nonhuman, Undead et Shadowlands permanents ; renvoyer p ennemie ciblée chez elle`
- **448 · Spinning Heel Kick** — `Battle → redresser votre Monk ciblé ; Battle supplémentaire provenant de lui ou le ciblant ?`
- **449 · Split the Reed** — `Battle [cibler votre Kensai] → détruire attachement ennemi ciblé ; action supplémentaire si votre Kensai a Weapon ?`
- **450 · Stand Against the Waves** — `Battle [au moins 1 Follower par unité de votre armée] → chef ennemi doit cibler et incliner autant de ses Personnalités redressées sans Follower que d’unités dans votre armée ; s’il ne le peut, incliner toutes les Personnalités sans Follower de son armée`
- **451 · Storm Heart** — `Political Sun Open → votre Courtier redressé ciblé défie p non-Courtier ciblée ; si honorable, elle peut refuser et être déshonorée ; duel sur PH des deux ; déshonorer gagnant sauf si perdant Shadowlands ; détruire perdant`
- **452 · Strength of the Bamboo** — `après action ciblant votre Hero → annuler sa destruction par les effets de l’action ; Hero +1F`
- **453 · Strength of the Divine** — `Battle → votre Paragon redressé ciblé +2F ou +2PH ; Mêlée égale à sa F ou à son PH (choix indépendant du bonus)`
- **454 · Strike With No Shadow** — `Invest [2G] → mélanger source dans votre paquet ; Open [incliner votre Ninja] → si provinces du joueur ciblé toutes vides, il choisit, cible et détruit une de ses Personnalités ; sinon, défausser carte d’une de ses provinces`
- **455 · Superior Strategist** — `Tactical Battle → chercher Battle Strategy dans Fate ; prendre Battle supplémentaire pour jouer une de ses capacités Battle, ou défausser la carte si non jouée`
- **456 · Surprising Resistance** — `Battle [incliner ou renvoyer votre p ciblée chez elle] → renvoyer p ennemie ciblée chez elle`
- **457 · The Egg of P'an Ku** — `Sun Open [9G] → cibler p ; mettre source en jeu chez vous ; tant que source est en jeu, copier la carte imprimée et ses effets permanents actifs au moment de la copie ; ignorer coûts, restrictions de jeu et déclenchements d’entrée copiés`
- **458 · The Fortunes Smile** — `Focus → +2H et piocher 1 ; Battle → cibler votre p et p ennemie ; calculer le plus haut de leurs PH ; donner autant de F à la vôtre et en retirer autant à l’autre`
- **459 · The Height of Courage** — `Battle → votre p ciblée et chacun de ses Followers +1F ; avant résolution d’action d’un autre joueur → annuler le mouvement de votre p ciblée dû à ses effets`
- **460 · The Light of Justice** — `Battle [votre Magistrate ciblé est chez lui et serait opposé au champ] → l’y déplacer ; redresser son unité s’il a bougé ; s’il est désormais opposé à des Personnalités déshonorées, action supplémentaire ?`
- **461 · The Path of Wisdom** — `avant fin de votre tour [source dans votre défausse] → reprendre source en main`
- **462 · The Sun Returns** — `avant résolution d’une Battle ou Engage [incliner le Tactician ciblé par la Strategy] → annuler ses effets`
- **463 · Tsuruchi Technique** — `continu [vous jouez Minor Clan Alliance] → capacités de source −1G ; Battle [1G] → Tir 3 ; après ciblage par votre Tir provenant d’une carte en unité [1G] → Tir +3 de puissance`
- **464 · Ulterior Motives** — `avant résolution d’action d’un autre joueur qui donnerait Shadowlands à votre p ou la déshonorerait → annuler effets de cette action ; si issue d’une Personnalité, la déshonorer et l’incliner ; autre Reaction avant résolution de Lobby → annuler ses effets`
- **465 · Ultimate Sacrifice** — `Battle [défausser 1] → détruire carte ennemie ciblée sans attachement`
- **466 · Unimpeachable Name** — `avant résolution d’action d’un autre joueur → réduire chaque perte de H de ses effets de 3, minimum 0 ; cibler et réhonorer p déshonorée ? ; Battle [incliner votre Shugenja ciblé] → incliner carte ennemie ciblée ; +2H`
- **467 · Unpredictable Strategy** — `Battle → cibler 2 Personnalités de même contrôleur à des lieux différents ; échanger ces lieux ; redresser toutes les cartes des unités qui ont bougé`
- **468 · Unwelcome Supervision** — `Sun Open → joueur ciblé défausse 1 au hasard`
- **469 · Veiled Menace** — `Political Open [cibler votre Courtier redressé] → contrôleur de p déshonorée ciblée −2H ; après chaque assignation de cette p ce tour, son contrôleur −1H`
- **470 · Versatile Army** — `Battle [3G ou 0G si vous contrôlez à la fois unité Cavalry et Infantry au champ] → redresser ou incliner p ciblée`
- **471 · Victory Through Deference** — `Focus après victoire → bannir 1 à 3 cartes des défausses ; Invest [1G] → piocher 1 ; Battle/Open → bannir 1 à 3 cartes des défausses ; cibler p et retirer une de ses capacités ou un de ses mots-clés en gras ce tour ? ; prendre action supplémentaire`
- **472 · Wanted for Questioning** — `Battle [cibler votre Magistrate redressé] → cibler p ennemie ; si déshonorée, détruire ses attachements ; la renvoyer chez elle`
- **473 · Wedge** — `Battle → interdire à l’auteur l’usage des capacités et le ciblage des cartes de l’unité de sa p ciblée ; avant résolution de bataille, doubler F de cette p et de chaque Follower de son unité ; la détruire après fin de bataille`
- **474 · Weigh the Cost** — `Focus → +1FV à source et à une autre de vos cartes focalisées ; Battle [renvoyer votre Samurai ciblé chez lui] → l’incliner ; province du champ +2PS ou −2PS ; p ennemie ciblée −3F ?`
- **475 · Well Prepared** — `Battle [vous contrôlez Terrain] → incliner ou redresser carte ciblée en unité`
- **476 · Well-Scouted Target** — `Battle [cibler votre Scout] → province du champ +3PS ou −3PS ; si Recon, Battle supplémentaire ? ; après ciblage d’une carte par Tir → Tir +2 de puissance`
- **477 · Wheels within Wheels** — `Open → seppuku de votre Humain honorable ciblé ; réhonorer une de vos Personnalités ? ; +2H`
- **478 · Where Tsudao Stood** — `après entrée du Terrain → piocher 1 si vous défendez ; choisir interdire tout gain de H ou toute perte de H issus d’actions durant cette bataille tant que Terrain en jeu`
- **479 · Will** — `Battle [XG] → recruter votre Paragon ou Samurai mort ciblé s’il serait opposé, −2G et ignorer exigence d’Honneur`
- **480 · Yarijutsu** — `Battle [incliner votre Weapon ciblée] → détruire p ennemie ciblée sans Weapon ni Armor si sa F < FV + bonus de F de votre Weapon`
- **481 · You Walk With Evil** — `Battle → cibler p non-Shadowlands dont l’armée contient Shadowlands ; l’incliner et la déshonorer ; lui donner Shadowlands permanent`

### 482–502 · Strongholds, Winds et dernières impressions

- **482 · Gates of Persistence** — `après ciblage d’un de vos Heroes par action d’un autre joueur [1/phase] → cet autre joueur défausse 1 ; Battle → votre p ciblée +2F par Personnalité qui lui est opposée ; si Hero, lui donner Elite`
- **483 · The White Tower** — `Tireless Open [cibler votre Shugenja] → traiter 1 ou 2 Personnalités ciblées d’autres joueurs comme Shadowlands pour vos traits et actions ce tour ; leurs contrôleurs peuvent annuler sur toute cible honorable ; déshonorer celles ainsi choisies`
- **484 · House of Striking Wings** — `après manœuvres de Cavalerie [un de vos Magistrates opposé à p déshonorée] → prendre Faveur ; Battle [cibler votre Magistrate redressé] → incliner p ennemie ciblée de C ≤ C du Magistrate ; Magistrate +2F ; +2H si cible ennemie déshonorée`
- **485 · Son of the Crane Castle** — `Recon Open → cibler 1 ou 2 provinces ; donner à votre Scout ciblé Battle [Recon] { Tir égal à sa F }`
- **486 · Last Glance Castle** — `Open → cibler votre Samurai et une de ses Weapons non-Unique ; Samurai copie une Battle/Open de la Weapon sans ses coûts s’il est Kensai, ou Weapon copie une Battle/Open du Samurai`
- **487 · Mountain Heart Palace** — `Tireless Moon Open → cibler votre province ; tout joueur déclarant une attaque non-Raid contre vous doit y assigner ≥1 Personnalité ; avant fin du tour, +2H si vous avez défendu une attaque non-Raid et que la province n’a pas été détruite en résolution`
- **488 · Last Breath Castle** — `après résolution de votre action Strategy vous ayant fait gagner H ou étant Bushido Virtue → vos Heroes opposés +1F ; après défausse de Bushido Virtue depuis votre main pour coût ou effet d’action → +2H`
- **489 · Sacred Watch Palace** — `après jeu de Terrain par vous → créer Personnalité Samurai Scout Lion 1F/1C/2PH ; Battle [vous attaquez] → détruire Terrain si possible ; créer et jouer Terrain Strategy { Recon ; vos Personnalités opposées au champ +1F }`
- **490 · Broken Blade Fortress** — `Raid Recon Open → créer attaque Raid dont la résolution n’incline pas vos Scouts ; après bataille gagnée, Tir 4 pouvant cibler Follower ou Personnalité sans Follower chez le défenseur ou dans une de ses provinces`
- **491 · Shiro Heichi** — `continu → permettre Equip de Weapons en Battle/Open ; après action de votre Weapon → vos Peurs et Mêlées issues de cartes à son lieu +1 de puissance ; Battle/Open → redresser votre Kensai ciblé et ses Weapons attachées`
- **492 · City of Sacrifice** — `continu → vos Shugenja humains ont Courtier et vos provinces +1PS par Shugenja contrôlé d’élément différent ; Sun Open → montrer dessus de Fate ; défausser si FV > nombre d’éléments distincts parmi vos Shugenja, sinon piocher cette carte`
- **493 · Shrine of Eight Heavens** — `production → Stronghold +2GP pour une seule Personnalité Tengoku ; après recrutement de Tengoku sans votre alignement → +2H ; Battle [cibler votre Tengoku redressé] → renvoyer p ennemie ciblée de F d’unité ou PH inférieur chez elle`
- **494 · Black Veil Estates** — `continu → Recon aux champs dont la province contient carte face visible ; Raid Open → créer attaque Raid dont la résolution n’incline pas vos Ninjas ; après bataille gagnée, défausser le contenu des provinces du défenseur et les remplir face visible`
- **495 · Silk and Shadow Palace** — `continu → vos actions Strategy peuvent vérifier C de vos Magistrates à la place de PH ; provinces des autres joueurs −1PS par Personnalité déshonorée qu’ils contrôlent ; Political Battle → déshonorer p ennemie ciblée ; action supplémentaire si vous attaquez ?`
- **496 · Far Traveler Castle** — `continu → vos unités Cavalry menées par Scout à 0 ou 1 attachement peuvent s’assigner à des champs vides durant manœuvres de Cavalerie ; Recon Open → cibler 1 ou 2 provinces ; rendre l’action Terrain de règle utilisable en Battle/Engage à leurs champs`
- **497 · White Shore Palace** — `après qu’une de vos actions incline ou détruit Follower ou Personnalité ennemie [1/tour] → +2H ; après gain de H en tant qu’attaquant → Peur égale au PH de votre Paragon ciblé`
- **498 · Eastern Domain, Hantei XLI** — `continu → Lobby +2 par Personnalité inclinée en jeu et Lobby en Dynasty ; Political Open [incliner source, Faveur] → cibler p redressée d’un autre joueur ; son contrôleur peut l’incliner ; à défaut, la déshonorer et piocher 1`
- **499 · New Rokugan, Iweko Tokisada** — `continu → Lobby +1 par carte en main du joueur actif ; autoriser Lobby en Moon Open pour défausser 1 ; Political Open [incliner source, Faveur] → nommer une carte ; annuler les nouveaux effets des Strategies portant ce titre et interdire d’attacher les cartes de ce titre ce tour`
- **500 · Western Provinces, Iweko Miaka** — `continu → Lobby +1 par attachement et Personnalité à vous ; début de partie → commencer avec Faveur si aucun autre joueur n’a votre Wind ; Political Open [incliner source, Faveur] → cibler 0 à 2 provinces d’un joueur ; mettre leur contenu sous son paquet et remplir face visible`
- **501 · Blessings of the Red Panda Spirit** — `Event → chaque joueur +1H et pioche 1 ; mélanger source dans votre Dynasty ?`
- **502 · Fireworks** — `après résolution d’Event [détruire source] → +2H ; Battle [détruire source] → choisir Peur 2 (+3 contre Nonhuman) ou Tir 3`
