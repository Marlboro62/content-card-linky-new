<p>
  ☕ <strong>Si cette carte vous est utile, vous pouvez soutenir le projet :</strong>
</p>

<div style="white-space: nowrap; line-height: 0;">
  <a
    href="https://www.buymeacoffee.com/Marlboro62"
    target="_blank"
    rel="noopener noreferrer"
    style="display: inline-block; text-decoration: none; vertical-align: middle;"
  ><img
    src="https://img.buymeacoffee.com/button-api/?text=Offrir%20un%20caf%C3%A9&emoji=%E2%98%95&slug=Marlboro62&button_colour=FF5F5F&font_colour=ffffff&font_family=Cookie&outline_colour=000000&coffee_colour=FFDD00"
    alt="Offrir un café sur Buy Me a Coffee"
    height="45"
    style="display: block; border: 0;"
  ></a>&nbsp;&nbsp;<a
    href="https://ko-fi.com/M4M2QL45X"
    target="_blank"
    rel="noopener noreferrer"
    style="display: inline-block; text-decoration: none; vertical-align: middle;"
  ><img
    src="https://storage.ko-fi.com/cdn/kofi6.png?v=6"
    alt="Soutenir le projet sur Ko-fi"
    height="45"
    style="display: block; border: 0;"
  ></a>
</div>

# Carte Enedis Linky New

[![Release](https://img.shields.io/github/v/release/Marlboro62/content-card-linky-new)](https://github.com/Marlboro62/content-card-linky-new/releases)
[![HACS Default](https://img.shields.io/badge/HACS-Default-41BDF5.svg)](https://hacs.xyz/)
[![Marketplace Default](https://img.shields.io/badge/Marketplace-Default-41BDF5.svg)](https://www.home-assistant.io/integrations/marketplace/)
[![Licence](https://img.shields.io/github/license/Marlboro62/content-card-linky-new)](LICENSE)
[![Home Assistant 2024.1+](https://img.shields.io/badge/Home%20Assistant-2024.1%2B-41BDF5.svg)](https://www.home-assistant.io/)

[![CI](https://img.shields.io/github/actions/workflow/status/Marlboro62/content-card-linky-new/release.yml?branch=main&label=CI)](https://github.com/Marlboro62/content-card-linky-new/actions/workflows/release.yml)
[![Activité des commits](https://img.shields.io/github/commit-activity/y/Marlboro62/content-card-linky-new)](https://github.com/Marlboro62/content-card-linky-new/commits/main)
[![Forum HACF](https://img.shields.io/badge/forum-HACF-green.svg)](https://forum.hacf.fr/t/84944)

Cartes Lovelace pour **[MyElectricalData new](https://github.com/MyElectricalData/myelectricaldata_new)** (mode client), dans le style de l'interface MyElectricalData :

- **Carte Enedis Linky New** : consommation Linky, heures creuses / heures pleines, Tempo, coût estimé et puissance maximale ;
- **Carte Enedis Linky New · Production** (depuis la 0.3.0) : production, ou bilan des échanges avec le réseau (injecté / soutiré), pour les installations solaires ;
- **Carte Enedis Linky New · Tempo** (depuis la 0.5.0) : mini-carte sur une ligne, couleur Tempo du jour et du lendemain et jours restants.

<p align="center"><img src="https://raw.githubusercontent.com/Marlboro62/content-card-linky-new/main/images/consommation-demo.png" alt="Carte Enedis Linky New avec des données simulées" width="700"></p>

🎮 **[Essayer la démo en ligne](https://marlboro62.github.io/content-card-linky-new/docs/demo.html)** : les vraies cartes (consommation, production, bilan, mini Tempo) avec des données simulées, sans installer Home Assistant.

Elle reprend l'esprit de [content-card-linky](https://github.com/MyElectricalData/content-card-linky), réécrite pour les entités publiées par l'export Home Assistant de MyElectricalData new. Pour l'add-on MyElectricalData **v1**, utilisez content-card-linky.

## Nouveautés de la 0.20.1

- **Couleur des heures creuses, journée en cours** : la couleur Tempo change à 6 h, donc les heures creuses de 0 h à 6 h prennent la couleur de la veille au lieu de celle du jour. Après 22 h, les heures creuses du jour s'y ajoutent sous la même couleur, faute de détail publié.

## Nouveautés de la 0.20.0

- **Puissance instantanée** : l'en-tête affiche « En ce moment : 464 VA », avec la part de la puissance souscrite. Le capteur de Linky TIC (export MQTT) est trouvé seul ; sinon, choisissez le vôtre dans l'option `power_now` (Téléinfo, ZLinky, Shelly…), en VA ou en W. `show_power_now: false` masque la ligne.
- **« Hier » toujours exact** : quand la veille n'est pas encore publiée, la carte affiche la date du dernier jour connu (« Sam. 19 déc. ») au lieu de l'appeler « Hier ».
- **Semaine dernière incomplète** : la case l'indique (« Incomplète : 6 jours sur 7 ») tant qu'un jour manque.

## Nouveautés de la 0.19.1

- **Tempo entre minuit et 6 h** : le jour Tempo change à 6 h. Avec les capteurs de Linky TIC, la carte affiche « Jusqu'à 6 h » et « Ensuite » au lieu de « Aujourd'hui » et « Demain », qui étaient trompeurs la nuit. Rien ne change avec les capteurs MyElectricalData.

## Nouveautés de la 0.19.0

**La journée en cours sans MQTT, avec l'app Linky TIC**

- À partir de Linky TIC 0.9.11, la carte lit la journée en cours (kWh depuis minuit, coût, heures creuses et heures pleines) dans `sensor.tic_linky_<pdl>_today`, sans export MQTT. Elle le trouve seule, même avec plusieurs compteurs : laissez l'option `today` vide.
- Le capteur d'historique choisi par erreur dans `today` est ignoré : la carte n'affiche plus la consommation d'hier comme celle du jour.

## Nouveautés de la 0.18.0

**Blocs rabattables**

- Avec `foldable: true`, les cases (semaine, mois, année), le graphique des derniers jours, la puissance maximale et EcoWatt se rabattent d'un clic sur leur bandeau. Rabattu, chaque bloc garde un résumé (kWh du mois, total de la période, pic en kVA, niveau EcoWatt). Le choix est retenu par le navigateur ; `tiles_open`, `chart_open`, `power_open` et `ecowatt_open` disent si chaque bloc est ouvert au départ.

## Nouveautés de la 0.17.0

**La journée en cours, en direct, avec l'app Linky TIC**

- Avec le capteur `sensor.linky_tic_consommation_aujourd_hui`, la carte s'ouvre sur **aujourd'hui** : consommation depuis minuit, coût, heures creuses et heures pleines, pic de puissance. La flèche ‹ revient à hier et aux jours précédents, le bouton « Aujourd'hui » ramène à la journée en cours. Les tuiles et le graphique restent sur les jours publiés. Options `today` (trouvé seul) et `show_today` (`false` pour ne pas l'afficher).

## Nouveautés de la 0.16.0

**Compatible avec l'app Linky TIC**

- Couleurs Tempo en français (`BLANC`), jours restants, prix `sensor.linky_tic_prix_*` et EcoWatt en texte, avec demain, après-demain et la frise heure par heure. Voir [Avec l'app Linky TIC](#avec-lapp-linky-tic).

## Nouveautés de la 0.15.0

**Carte Bouteille de gaz : mode manuel** (demande de Sansverg0gne, issue #35)

- `manual: true` ajoute un bouton **« Nouvelle bouteille »** dans la carte : plus besoin de tag NFC ni d'automatisation. Voir [Mode manuel](#mode-manuel).
- Le prix de la recharge est demandé à chaque fois (vide = dernier prix connu) ; un second appui à moins d'un jour est refusé.
- Avec un simple **calendrier**, la carte fonctionne sans aucun helper : date d'installation, durées, moyenne et prix sont lus dans les événements qu'elle y écrit.
- Tuile Coût : coût par jour en plus du coût par mois et par an.

## Nouveautés de la 0.14.0

**Coût des heures creuses et des heures pleines** (demande de WarC0zes, issue #36)

- Le coût de chaque part s'affiche à côté de ses kWh : sous la barre HC/HP du jour (« Heures creuses 4,10 kWh · 0,87 € ») et dans le détail d'un jour passé (« HC 4,10 · 0,87 € »), sans ligne de plus.
- Prix utilisés, comme pour le coût du jour : ceux saisis dans la carte (`hc_price`, `hp_price`), sinon les coûts HC / HP publiés par MyElectricalData (`dailyweek_costHC`, `dailyweek_costHP`), sinon les prix Tempo du jour. L'abonnement reste à part, dans le coût total.
- Seulement quand le détail HC/HP est publié par Enedis (pas sur les jours estimés). `show_hc_hp_cost: false` pour le masquer.

## Nouveautés de la 0.13.1

**Correction**

- Éditeur visuel : les champs EcoWatt demain et après-demain sont vides par défaut (capteur trouvé automatiquement). Ils n'affichent plus « Entité inconnue sélectionnée » avec les capteurs `sensor.myelectricaldata_ecowatt_*`, et la croix les vide vraiment.

## Nouveautés de la 0.13.0

**EcoWatt sur trois jours** (demande de Sansverg0gne, issue #32)

- Le bloc EcoWatt affiche **aujourd'hui, demain et après-demain** (`ecowatt_j1`, `ecowatt_j2`), avec les libellés officiels de [monecowatt.fr](https://www.monecowatt.fr/) : « Pas d'alerte », « Système électrique tendu » (« Les éco-gestes sont les bienvenus. »), « Système électrique très tendu » (« Des coupures sont inévitables si nous ne baissons pas notre consommation. »).
- Tant que RTE n'a pas publié demain ou après-demain, la ligne indique « Prévisions à venir », comme le site ; aujourd'hui reste masqué sans données.
- **Frise heure par heure** de chaque jour (attributs `hourly_values` ou `forecast` des capteurs), avec les **heures décarbonées** en vert foncé et l'heure en cours encadrée (`show_ecowatt_hours`).
- Les capteurs J+1 et J+2 sont trouvés tout seuls (`sensor.rte_ecowatt_j1`, `sensor.myelectricaldata_ecowatt_j1`…, ou le nom du capteur du jour avec `_j1` / `_j2`).

**Correction**

- Mois en cours : l'écart compare désormais la même période de l'an dernier (au lieu d'un « +612 % » trompeur en début de mois).

## Nouveautés de la 0.10.0

**Nouvelle carte**

- **Carte Pleins** : déménagée dans sa propre carte, [Budget carburant](https://github.com/Marlboro62/budget-carburant) (voir plus bas).
- **Carte Bouteille de gaz** (`custom:content-card-linky-new-bouteille`) : bouteille de gaz (butane, propane) suivie par un tag NFC bipé à chaque changement : jours en service, gaz restant estimé, fin estimée, consommation, coût et historique des bouteilles. Voir [Carte Bouteille de gaz](#carte-bouteille-de-gaz).

## Nouveautés de la 0.9.0

**Nouvelle carte** (demande d'olivr2s, issue #12)

- **Carte Gazpar** (`custom:content-card-linky-new-gazpar`) : consommation de gaz du compteur Gazpar de GRDF, dans le style de la carte Linky. Voir [Carte Gazpar](#carte-gazpar).

## Nouveautés de la 0.8.0

**Nouvelles options** (demandes de WarC0zes, issues #10 et #11)

- `font_size` : taille du texte de la carte, de 70 à 150 %.
- `show_power` : masquer le bloc de la puissance maximale, pour une carte plus courte.
- `tiles_horizontal` : avec `show_week`, les six tuiles en 3 colonnes de 2, de la plus courte période à la plus longue (semaine, mois, année), pour une carte moins haute.

**Corrections**

- Aucune correction de fonctionnement dans cette version ; le README décrit maintenant toutes les options de la carte.

## 🧩 Fait partie de l'écosystème MyElectricalData new

Ces projets sont **non officiels**, maintenus par Marlboro62, sans lien avec l'équipe MyElectricalData. Ils s'appuient sur le [mode client de MyElectricalData new](https://github.com/MyElectricalData/myelectricaldata_new), relié à la passerelle [www.v2.myelectricaldata.fr](https://www.v2.myelectricaldata.fr).

| Projet | Rôle |
| --- | --- |
| **Cartes Lovelace (ce dépôt)** | Affichent conso, Tempo, coût, puissance max, production et bilan dans un tableau de bord Home Assistant |
| [Carte Linky Appareils](https://github.com/Marlboro62/linky-appareils-card) | Coûts par circuit et par appareil (jour, mois, cycle), au tarif en cours |
| [Carte Linky Solaire](https://github.com/Marlboro62/linky-solaire-card) | Produit, importé et exporté jour par jour, autoconsommation |

## Ce qu'affiche la carte

- la couleur Tempo d'aujourd'hui et de demain, et les jours restants par couleur ;
- la consommation de la veille, son évolution, le coût estimé et la répartition HC / HP ;
- la navigation jour par jour (‹ ›) pour remonter dans l'historique disponible, avec l'évolution par rapport à la veille de chaque jour (bouton « Hier » pour revenir) ;
- le mois en cours, le mois dernier, l'année en cours et la part d'heures pleines, avec la comparaison à l'année précédente ; en option (`show_week`), la semaine en cours et la semaine dernière ;
- un graphique des 7, 14 ou 31 derniers jours (HC et HP empilés, jours colorés selon Tempo) ; un clic sur un jour affiche son détail ;
- la puissance maximale de la période, comparée à la puissance souscrite ;
- EcoWatt d'aujourd'hui, de demain et d'après-demain, avec la frise heure par heure (aujourd'hui seulement quand des données sont disponibles).

Les données pas encore publiées par Enedis sont signalées comme telles, au lieu d'afficher `-1`.

## Prérequis

- MyElectricalData new en mode client (Docker) ;
- l'export **Home Assistant** activé dans l'interface MyElectricalData (page Home Assistant : URL de Home Assistant et jeton d'accès longue durée) ;
- une **offre** sélectionnée sur la carte de votre PDL dans l'interface MyElectricalData, pour que les prix soient publiés.

L'export crée notamment `sensor.linky_<pdl>_consumption`, `sensor.rte_tempo_today`, `sensor.rte_tempo_tomorrow`, `sensor.edf_tempo_info` et les prix `sensor.edf_tempo_price_*`.

Selon la version de Home Assistant, ces entités peuvent aussi s'appeler `sensor.myelectricaldata_tempo_today`, `sensor.myelectricaldata_tempo_info`, `sensor.myelectricaldata_tempo_price_*`, `sensor.myelectricaldata_ecowatt_j0`… La carte utilise automatiquement le nom qui existe chez vous, même si l'éditeur visuel a enregistré les noms par défaut dans la configuration.

### Avec l'app Linky TIC

La carte lit aussi les entités de l'app **Linky TIC** (relevés du ZLinky, sans passerelle MyElectricalData) :

```yaml
type: custom:content-card-linky-new
entity: sensor.tic_linky_<pdl>_consumption
tempo_today: sensor.linky_tic_couleur_tempo_aujourd_hui
tempo_tomorrow: sensor.linky_tic_couleur_tempo_demain
tempo_info: sensor.linky_tic_jours_bleus_restants
ecowatt: sensor.linky_tic_ecowatt_aujourd_hui
price_prefix: sensor.linky_tic_prix_
```

- Journée en cours en direct : lue dans `sensor.tic_linky_<pdl>_today` (Linky TIC 0.9.11 ou plus récent), sinon dans `sensor.linky_tic_consommation_aujourd_hui` (export MQTT). Option `today`, trouvée seule.

- Couleurs Tempo en français (`BLANC`, `BLEU`, `ROUGE`), jours restants lus dans les attributs `restants` / `utilises`, prix `sensor.linky_tic_prix_bleu_hc`…
- EcoWatt en texte (« Pas d'alerte ») : aujourd'hui, demain et après-demain, frise heure par heure comprise, viennent de l'attribut `jours` du seul capteur `ecowatt` (`ecowatt_j1` et `ecowatt_j2` ne servent pas).
- Sans ces lignes, la carte essaie ces noms d'elle-même, mais seulement si les entités MyElectricalData n'existent pas. Après le passage de MyElectricalData à Linky TIC, les anciennes entités MQTT peuvent rester (messages retenus par le broker) avec leurs dernières valeurs : indiquez alors les entités Linky TIC dans la configuration.

## Installation

### Avec HACS

1. Dans HACS, cherchez **Carte Enedis Linky New** et installez-la.
2. Rechargez la page (Ctrl+F5).

Si la carte n'apparaît pas encore dans la recherche de HACS, ajoutez le dépôt à la main : menu **⋮** → **Dépôts personnalisés**, adresse `https://github.com/Marlboro62/content-card-linky-new`, type **Tableau de bord** (Dashboard), puis cherchez **Carte Enedis Linky New**.

### Manuellement

1. Téléchargez [`content-card-linky-new.js`](https://raw.githubusercontent.com/Marlboro62/content-card-linky-new/main/content-card-linky-new.js) (clic droit → Enregistrer sous) et copiez-le dans `/config/www/`.
2. **Paramètres → Tableaux de bord → ⋮ → Ressources → Ajouter** : URL `/local/content-card-linky-new.js?v=0.5.0`, type **Module JavaScript**.
3. Rechargez la page (Ctrl+F5). Changez le `?v=` à chaque mise à jour du fichier.

> **Vous utilisiez la version 0.2.2 ou antérieure ?** Le fichier s'appelle désormais `content-card-linky-new.js` et le type `custom:content-card-linky-new`. L'ancien type `custom:content-card-linky-v2` reste reconnu : vos tableaux de bord continuent de fonctionner. En installation manuelle, remplacez l'ancienne ressource `/local/content-card-linky-v2.js` par la nouvelle.

## Configuration

La carte se configure avec l'éditeur visuel, ou en YAML :

```yaml
type: custom:content-card-linky-new
entity: sensor.linky_<pdl>_consumption
days: 14
subscribed_power: 6
theme: v2
```

| Option | Défaut | Description |
|---|---|---|
| `entity` | obligatoire | Capteur de consommation `sensor.linky_<pdl>_consumption` |
| `title` | `Linky` | Titre affiché |
| `days` | `14` | Historique du graphique : `7`, `14` ou `31` jours |
| `subscribed_power` | aucun | Puissance souscrite en kVA (celle du compteur), pour la jauge de puissance maximale |
| `subscription_price` | aucun | Abonnement mensuel TTC en €/mois : ajouté au coût de chaque jour, au prorata des jours du mois (18,36 € en octobre : 0,59 € par jour) |
| `hc_price`, `hp_price` | aucun | Prix du kWh TTC en heures creuses et pleines (€/kWh), pour un contrat dont les prix ne sont pas dans MyElectricalData. Remplacent les prix de l'offre et les prix Tempo pour le calcul du coût |
| `base_price` | aucun | Prix du kWh TTC pour une option Base (€/kWh), utilisé si `hc_price` / `hp_price` ne sont pas renseignés |
| `theme` | `v2` | `v2` : style bleu nuit de l'interface MyElectricalData (valeur conservée pour compatibilité) ; `auto` : style MyElectricalData, bleu nuit quand Home Assistant est en mode sombre et clair en mode clair ; `ha` : couleurs du thème Home Assistant |
| `show_cost` | `true` | Afficher les coûts estimés |
| `show_hc_hp_cost` | `true` | Afficher le coût des heures creuses et des heures pleines à côté de leurs kWh (jour affiché et détail d'un jour), quand le détail HC/HP et les prix sont connus |
| `show_pdl` | `true` | Afficher le numéro de PDL sous le titre |
| `show_tempo` | `true` | Afficher Tempo : couleurs d'aujourd'hui et de demain, jours restants et pastilles de couleur sous le graphique. Mettre `false` sans contrat Tempo : tout l'affichage Tempo disparaît et les prix Tempo ne servent plus au calcul du coût |
| `show_ecowatt` | `true` | Afficher EcoWatt. Mettre `false` pour le masquer |
| `show_week` | `false` | Ajouter deux tuiles : **semaine en cours** (du lundi à hier, comparée à la même période de la semaine dernière) et **semaine dernière** (lundi à dimanche) |
| `tiles_horizontal` | `false` | Avec `show_week` : tuiles en **3 colonnes de 2**, semaine, mois et année (en cours en haut, précédente en bas), pour une carte moins haute |
| `show_power` | `true` | Afficher le bloc de la **puissance maximale** sur la période du graphique |
| `font_size` | `100` | Taille du texte de la carte, en % (70 à 150) |
| `tempo_today` | `sensor.rte_tempo_today` | Couleur Tempo du jour |
| `tempo_tomorrow` | `sensor.rte_tempo_tomorrow` | Couleur Tempo du lendemain |
| `tempo_info` | `sensor.edf_tempo_info` | Jours Tempo restants. Selon l'installation, l'entité peut s'appeler `sensor.edf_tempo_tempo_info` : la carte essaie les deux noms si celui-ci n'existe pas |
| `ecowatt` | `sensor.rte_ecowatt_j0` | Signal EcoWatt du jour (ligne masquée si indisponible) |
| `ecowatt_j1`, `ecowatt_j2` | vide (automatique) | Signal EcoWatt de demain et d'après-demain (« Prévisions à venir » tant que RTE n'a pas publié). Vides, la carte essaie `sensor.rte_ecowatt_j1`, `sensor.myelectricaldata_ecowatt_j1`… puis le nom du capteur du jour en `_j1` / `_j2` |
| `show_ecowatt_days` | `true` | Afficher aussi demain et après-demain. `false` : seulement aujourd'hui, comme avant la 0.13.0 |
| `show_ecowatt_hours` | `true` | Frise EcoWatt heure par heure (heures décarbonées en vert foncé, heure en cours encadrée) |
| `price_prefix` | `sensor.edf_tempo_price_` | Préfixe des capteurs de prix Tempo (`sensor.myelectricaldata_tempo_price_` essayé automatiquement si les premiers n'existent pas) |
| `today` | vide (automatique) | Consommation d'aujourd'hui en direct (app Linky TIC). Vide, la carte essaie `sensor.tic_linky_<pdl>_today`, puis `sensor.linky_tic_consommation_aujourd_hui` |
| `show_today` | `true` | Ouvrir la carte sur la journée en cours quand ce capteur existe |
| `power_now` | vide (automatique) | Puissance instantanée : tout capteur en VA, kVA, W ou kW, affiché dans son unité. Vide, la carte essaie `sensor.linky_tic_puissance_apparente` (Linky TIC avec export MQTT). La part de la puissance souscrite s'affiche seulement en VA ou kVA, avec `subscribed_power` (ou la puissance souscrite de Linky TIC si le capteur vient de lui) |
| `show_power_now` | `true` | Afficher la puissance instantanée quand ce capteur existe |
| `foldable` | `false` | Blocs rabattables d'un clic : cases, graphique, puissance maximale, EcoWatt. Le choix fait sur la carte est retenu par le navigateur, tant que le réglage `<bloc>_open` ne change pas |
| `tiles_open`, `chart_open`, `power_open`, `ecowatt_open` | `true` | Avec `foldable` : bloc ouvert au départ (`false` : rabattu, seul son résumé reste) |
| `hc_color` | `#4a7bd8` (bleu) | Couleur des heures creuses : graphique, barre HC/HP, légende et détail du jour. Code `"#1e88e5"` (entre guillemets en YAML), `[r, g, b]`, `rgb(...)` ou nom de couleur CSS |
| `hp_color` | `#d27333` (orange) | Couleur des heures pleines, mêmes formats que `hc_color` |
| `base_color` | `hc_color` (bleu) | Couleur des barres du graphique pour un **contrat Base** (sans heures creuses / pleines), mêmes formats que `hc_color` |
| `hc_blue_color`, `hp_blue_color` | `hc_color`, `hp_color` | Couleurs HC et HP des **jours bleus** (contrat Tempo) |
| `hc_white_color`, `hp_white_color` | `hc_color`, `hp_color` | Couleurs HC et HP des **jours blancs** |
| `hc_red_color`, `hp_red_color` | `hc_color`, `hp_color` | Couleurs HC et HP des **jours rouges** |

### Couleurs des heures creuses et pleines

Dans l'éditeur visuel, chaque couleur se choisit sur une **roue de couleurs** (comme celle des lumières de Home Assistant) : la teinte autour du cercle, une couleur plus pâle vers le centre, et un curseur de **luminosité**. Le code de la couleur s'affiche dans un champ, où l'on peut aussi le saisir, et le bouton **Couleur par défaut** revient au bleu et à l'orange d'origine (l'option disparaît alors du YAML).


**Contrat Tempo : six couleurs.** Dans l'éditeur, la case **Couleurs selon la couleur Tempo du jour** ajoute six roues : HC et HP des jours bleus, blancs et rouges. Chaque barre du graphique et la barre HC/HP du jour prennent les couleurs de leur jour Tempo, et la légende affiche une paire HC / HP par couleur présente sur la période. Une couleur non réglée reprend `hc_color` / `hp_color` ; décocher la case retire les six options.

**Contrat Base.** Sans heures creuses ni pleines, la carte le détecte seule : les barres du graphique prennent `base_color` (bleu par défaut) au lieu du gris des jours en attente, la légende affiche « Base » et la carte n'annonce plus de détail HC/HP.

```yaml
type: custom:content-card-linky-new
entity: sensor.linky_<pdl>_consumption
hc_blue_color: "#7fb3ff"
hp_blue_color: "#0047ab"
hc_white_color: "#e0e0e0"
hp_white_color: "#8a8a8a"
hc_red_color: "#ff9e9e"
hp_red_color: "#c00000"
```

Pour essayer sans rien installer : [démo en ligne](https://marlboro62.github.io/content-card-linky-new/docs/demo.html), réglage **Couleurs HC / HP** → **Choisies avec la roue**. Le texte du détail HC/HP reprend la teinte choisie en restant lisible sur le fond de la carte.

```yaml
type: custom:content-card-linky-new
entity: sensor.linky_<pdl>_consumption
hc_color: "#1e88e5"
hp_color: "#e53935"
```

## Mini-carte Tempo

Une ligne, pour le haut d'un tableau de bord ou un téléphone : couleur Tempo d'aujourd'hui et de demain, et jours restants par couleur. Elle est incluse dans le même fichier, sans ressource à ajouter.

```yaml
type: custom:content-card-linky-new-tempo
```

| Option | Défaut | Description |
|---|---|---|
| `tempo_today` | `sensor.rte_tempo_today` | Couleur Tempo du jour |
| `tempo_tomorrow` | `sensor.rte_tempo_tomorrow` | Couleur Tempo du lendemain |
| `tempo_info` | `sensor.edf_tempo_info` | Jours restants (`sensor.edf_tempo_tempo_info` essayé aussi automatiquement) |
| `show_remaining` | `true` | Afficher les jours restants |
| `theme` | `v2` | `v2`, `auto` ou `ha`, comme les autres cartes |

## Carte Production et bilan

Le même fichier fournit une deuxième carte, `custom:content-card-linky-new-production`, pour les points de livraison qui ont de la production (panneaux solaires…). Pas de ressource à ajouter : elle est disponible dès que la carte de consommation est installée.

L'export Home Assistant de MyElectricalData crée le capteur `sensor.linky_<pdl>_production` **uniquement si votre PDL a de la production**.

**Mode `production`** : production de la veille et son évolution, pic d'injection, mois en cours (avec projection), mois dernier, année, meilleur jour, graphique des 7, 14 ou 31 derniers jours, et revenu estimé si vous indiquez un prix de rachat.

<p align="center"><img src="https://raw.githubusercontent.com/Marlboro62/content-card-linky-new/main/images/production-reelle.jpg" alt="Carte Production avec de vraies données" width="360"></p>
<p align="center"><sub>Carte Production avec de vraies données, capture partagée par <a href="https://github.com/Userfreedu42">@Userfreedu42</a> (merci !).</sub></p>

```yaml
type: custom:content-card-linky-new-production
entity: sensor.linky_<pdl>_production
sale_price: 0.04
```

**Mode `bilan`** : énergie injectée et soutirée, solde réseau du jour, du mois et de l'année, et graphique des deux sens (injecté au-dessus, soutiré en dessous).

```yaml
type: custom:content-card-linky-new-production
mode: bilan
entity: sensor.linky_<pdl>_production
consumption_entity: sensor.linky_<pdl>_consumption
```

| Option | Défaut | Description |
|---|---|---|
| `entity` | obligatoire | Capteur de production `sensor.linky_<pdl>_production` |
| `mode` | `production` | `production` ou `bilan` |
| `consumption_entity` | aucun | Capteur de consommation, **obligatoire en mode `bilan`** |
| `title` | `Production` / `Bilan réseau` | Titre affiché |
| `days` | `14` | Historique du graphique : `7`, `14` ou `31` jours |
| `sale_price` | aucun | Prix de rachat en €/kWh, pour estimer le revenu (mode `production`) |
| `theme` | `v2` | `v2`, `auto` ou `ha`, comme la carte de consommation |
| `show_pdl` | `true` | Afficher le numéro de PDL sous le titre |

> ⚠️ **Ce que mesure Enedis** : le compteur Linky ne voit que les échanges avec le réseau. Avec un contrat de **vente du surplus**, la « production » est l'énergie **injectée** (le surplus), pas la production totale des panneaux ; avec la **vente totale**, c'est bien toute la production. L'énergie produite et consommée sur place (autoconsommation) n'est pas visible par Enedis : pour la mesurer, il faut un capteur côté onduleur. Le mode `bilan` montre donc le solde des échanges avec le réseau, pas votre autoconsommation.

## Carte Gazpar

Le même fichier fournit aussi une carte pour le **gaz**, `custom:content-card-linky-new-gazpar`, pour le compteur **Gazpar** de GRDF. Pas de ressource à ajouter.

Elle lit le capteur de l'intégration [home-assistant-gazpar](https://github.com/ssenart/home-assistant-gazpar) (HACS), par défaut `sensor.gazpar`, avec ses relevés quotidiens, hebdomadaires, mensuels et annuels.

- **Dernier relevé** : énergie en kWh, volume en m³, température, et son évolution par rapport au même jour de la semaine précédente.
- **Tuiles** : mois en cours (avec projection et la même période l'an dernier), mois dernier (et son évolution sur un an), dernière semaine complète (et son évolution), année en cours.
- **Graphique** des 7, 14 ou 31 derniers relevés, les jours estimés par GRDF en plus pâle ; un clic sur un jour donne son détail : kWh, m³, index du compteur, coefficient de conversion, température.
- **Coût estimé** si vous indiquez le prix du kWh de gaz.

<p align="center"><img src="https://raw.githubusercontent.com/Marlboro62/content-card-linky-new/main/images/gazpar-demo.png" alt="Carte Gazpar avec des données simulées" width="360"></p>
<p align="center"><sub>Carte Gazpar, données simulées de la <a href="https://github.com/Marlboro62/content-card-linky-new/blob/main/docs/demo.html">démo</a>.</sub></p>

```yaml
type: custom:content-card-linky-new-gazpar
entity: sensor.gazpar
price: 0.105
```

| Option | Défaut | Description |
|---|---|---|
| `entity` | obligatoire | Capteur Gazpar, `sensor.gazpar` par défaut |
| `title` | `Gazpar` | Titre affiché |
| `days` | `14` | Historique du graphique : `7`, `14` ou `31` jours. L'intégration home-assistant-gazpar ne garde que les 14 derniers relevés quotidiens dans ses attributs : au-delà, la carte complète avec les statistiques long terme (voir `statistics`) |
| `statistics` | `true` | **Bêta.** Au-delà des 14 relevés de l'attribut `daily`, compléter le graphique avec la variation quotidienne des statistiques long terme de Home Assistant (barres claires). Avec le capteur de l'intégration, ces statistiques sont datées du jour où Home Assistant a reçu les relevés GRDF (1 à 3 jours de retard, parfois par paquets) : les barres peuvent être décalées ou irrégulières. `false` pour s'en tenir aux 14 relevés |
| `statistic_id` | le capteur | Statistique à lire à la place de celle du capteur, par exemple l'énergie importée par [Gazpar2HAWS](https://github.com/ssenart/gazpar2haws), datée au jour du relevé GRDF |
| `price` | aucun | Prix du kWh de gaz en €/kWh, pour estimer le coût (hors abonnement) |
| `theme` | `v2` | `v2`, `auto` ou `ha`, comme la carte de consommation |
| `show_pce` | `true` | Afficher le numéro de PCE sous le titre |
| `font_size` | `100` | Taille du texte, de 70 à 150 % |

**Pas encore de compteur Gazpar ?** Le package [`docs/gazpar_demo.yaml`](https://github.com/Marlboro62/content-card-linky-new/blob/main/docs/gazpar_demo.yaml) crée un capteur factice `sensor.gazpar_demo`, avec les mêmes attributs que l'intégration, pour essayer la carte : copiez-le dans `/config/packages/` (avec `packages: !include_dir_named packages` sous `homeassistant:` dans `configuration.yaml`), puis redémarrez.

> GRDF publie les relevés avec **un à trois jours de retard**. L'énergie est calculée par GRDF à partir du volume et du coefficient de conversion (pouvoir calorifique du gaz), qui varie un peu d'un jour à l'autre.

## Carte Bouteille de gaz

Pour une cuisinière ou un chauffage sur **bouteille de gaz** (butane, propane), `custom:content-card-linky-new-bouteille` suit la bouteille en service, dans le même style. Pas de ressource à ajouter.

Le principe : on **bipe un tag NFC** (ou on appuie sur un bouton) à chaque nouvelle bouteille. Une automatisation note la date d'installation et la durée de la bouteille précédente, et ajoute un événement au calendrier. Le package [`docs/bouteille_gaz.yaml`](https://github.com/Marlboro62/content-card-linky-new/blob/main/docs/bouteille_gaz.yaml) crée tout ce qu'il faut : date d'installation, prix, capacité, durée moyenne, automatisation du tag et alerte « bientôt vide ».

- **En service depuis** : jours depuis l'installation, jours restants estimés et jauge du gaz restant (en kg et en %).
- **Tuiles** : durée moyenne d'une bouteille, fin estimée, consommation (g/jour), coût par mois et par an.
- **Historique** des bouteilles, lu dans le calendrier où chaque changement est noté.

<p align="center"><img src="https://raw.githubusercontent.com/Marlboro62/content-card-linky-new/main/images/bouteille-demo.png" alt="Carte Bouteille de gaz avec des données simulées" width="360"></p>
<p align="center"><sub>Carte Bouteille de gaz, données simulées.</sub></p>

```yaml
type: custom:content-card-linky-new-bouteille
calendar: calendar.home
label: Butane 10 kg
```

| Option | Défaut | Description |
|---|---|---|
| `installed` | `input_datetime.bouteille_gaz_installee_le` | Date d'installation de la bouteille en service |
| `average` | `sensor.bouteille_gaz_duree_moyenne` | Durée moyenne d'une bouteille, en jours ; sans elle, calculée d'après le calendrier |
| `price` | `input_number.bouteille_gaz_prix` | Prix d'une recharge : entité ou nombre |
| `capacity` | `input_number.bouteille_gaz_capacite` | Capacité en kg : entité ou nombre (`10` si absente) |
| `calendar` | aucun | Calendrier où chaque changement est noté, pour l'historique |
| `calendar_summary` | `Bouteille Gaz` | Titre des événements de changement dans ce calendrier |
| `title` | `Bouteille de gaz` | Titre affiché |
| `label` | aucun | Texte sous le titre (type de bouteille) |
| `history` | `5` | Bouteilles affichées dans l'historique |
| `warn_days` | `10` | Jours restants à partir desquels la jauge passe en rouge |
| `theme` | `v2` | `v2`, `auto` ou `ha`, comme la carte de consommation |
| `font_size` | `100` | Taille du texte, de 70 à 150 % |

> Les estimations (gaz restant, fin, consommation, coût) apparaissent **après la première bouteille terminée** : il faut une durée complète pour connaître la consommation. Elles supposent un usage régulier.

### Mode manuel

Sans tag NFC ni package : activez `manual: true` et choisissez un **calendrier** où noter les changements (un calendrier local : **Paramètres › Appareils et services › Ajouter une intégration › Calendrier local**).

```yaml
type: custom:content-card-linky-new-bouteille
manual: true
calendar: calendar.bouteille_gaz
capacity: 13
```

Quand vous installez une bouteille, touchez **« Nouvelle bouteille »**, saisissez le prix si besoin (vide = dernier prix connu), puis validez. La carte :

- note un événement « Bouteille Gaz » au calendrier, avec en description le prix et la durée de la bouteille précédente (« Prix : 32,50 € · bouteille précédente : 35 jours ») ;
- met à jour, s'ils existent, la date d'installation (`installed`), le prix (`price`) et les aides du package (durée totale, dernière durée, nombre de bouteilles), pour que la durée moyenne du package reste juste ;
- refuse un second appui à moins de `min_days_between` jour (1 par défaut), pour ne pas compter deux fois la même bouteille.

Sans `input_datetime`, la date d'installation est celle du dernier changement noté au calendrier ; sans `input_number` de prix, le prix est le dernier noté au calendrier.

| Option | Défaut | Description |
|---|---|---|
| `manual` | `false` | Bouton « Nouvelle bouteille » dans la carte |
| `ask_price` | `true` | Demander le prix à chaque nouvelle bouteille |
| `min_days_between` | `1` | Un nouvel appui à moins de ce nombre de jours est refusé |
| `total_days`, `last_days`, `finished` | aides du package | Durée totale, dernière durée et nombre de bouteilles terminées, mis à jour par le bouton s'ils existent |

## Carte Pleins : déménagée

La carte Pleins des bêtas 0.10.0 a déménagé dans sa propre carte,
**[Budget carburant](https://github.com/Marlboro62/budget-carburant)**, qui installe aussi tout le
suivi des pleins par tag NFC depuis son éditeur. Installez-la, puis remplacez
`custom:content-card-linky-new-pleins` par `custom:budget-carburant-card` : mêmes options, et les
pleins déjà notés au calendrier sont gardés. L'ancien type affiche désormais un message qui le rappelle.

## À savoir

- **Coût estimé**, hors abonnement sauf si `subscription_price` est renseigné :
  - **prix saisis dans la carte** (`hc_price` + `hp_price`, ou `base_price`) : ils sont prioritaires, pour un contrat dont les prix ne sont pas dans MyElectricalData (par exemple un Zen Fixe souscrit avant la grille actuelle) ;
  - **offre avec prix HC / HP ou Base** (Zen Fixe, Tarif Bleu…) : coût calculé par MyElectricalData avec l'offre choisie sur le PDL (attribut `dailyweek_cost`). Pour un prix différent de la grille actuelle (contrat souscrit plus tôt), choisir la bonne grille dans MyElectricalData, case « Afficher les offres obsolètes » ;
  - **Tempo** : calculé par la carte (HC et HP du jour multipliés par le prix Tempo de la couleur du jour). Les heures creuses de 0 h à 6 h appartiennent en réalité au jour Tempo de la veille : l'estimation peut donc légèrement différer de la facture.
- **Jours Tempo restants** : calculés à partir du quota et des jours utilisés.
- **Cumuls annuels** : calculés par MyElectricalData en année civile.

## Licence

AGPL-3.0 (versions publiées avant le 12/12/2026 : MIT). Merci à [saniho](https://github.com/saniho/content-card-linky) et à l'équipe [MyElectricalData](https://github.com/MyElectricalData) pour content-card-linky, dont cette carte s'inspire.

## Nom du projet et forks

Ce dépôt est la seule source officielle de **Carte Enedis Linky New** (releases, HACS, support),
maintenu par [Marlboro62](https://github.com/Marlboro62).

La licence AGPL-3.0 autorise à copier, modifier et redistribuer le code, à condition de rester sous AGPL-3.0, de publier le code source de la version modifiée (y compris pour un service accessible par le réseau) et de conserver les mentions de copyright. Si vous publiez une version modifiée :

- gardez les mentions de copyright du fichier [`LICENSE`](https://github.com/Marlboro62/content-card-linky-new/blob/main/LICENSE) (© Marlboro62) ;
- **donnez-lui un autre nom** et d'autres types de carte (`custom:content-card-linky-new`, `custom:content-card-linky-new-production` et `custom:content-card-linky-new-tempo` sont ceux de ce dépôt) :
  Home Assistant ne peut pas charger deux cartes du même type, et personne ne doit confondre les deux versions dans HACS ;
- ne la présentez pas comme la version officielle et n'orientez pas vers ce dépôt les demandes
  de support qui concernent votre version.

Une correction ou une idée ? Les **pull requests** et les **issues** sont les bienvenues ici :
elles profitent à tous les utilisateurs.
