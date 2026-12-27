# 💧 Nexus Cuve

[![Rejoindre le Discord Nexus](https://img.shields.io/badge/Discord-Rejoindre-5865F2?logo=discord&logoColor=white)](https://discord.gg/KV7V337FuM)

> 💬 **Une question, une idée, un bug ?** Rejoignez le Discord Nexus : https://discord.gg/KV7V337FuM
>
> ⭐ **Ce projet vous est utile ?** Mettez-lui une étoile, en haut à droite de cette page : cela aide les autres à le trouver.

*Anciennement « Water Tank Monitor Card ».*

Une carte Home Assistant (Lovelace) moderne, animée et hautement personnalisable pour suivre en temps réel le niveau, le volume et les statistiques de votre cuve de récupération d'eau de pluie ou de votre réservoir.

![Version](https://img.shields.io/github/v/release/xez7082/water-tank-card?style=flat-square)
![HACS](https://img.shields.io/badge/HACS-Custom-orange.svg?style=flat-square)
![Licence](https://img.shields.io/github/license/xez7082/water-tank-card?style=flat-square)

---

## ✨ Fonctionnalités

* **Cuve 3D Dynamique :** Rendu visuel de la cuve avec une animation fluide de l'eau, des vagues de surface (SVG) et des bulles montantes.
* **Indicateur de niveau intelligent :** Une échelle de graduation (0% à 100%) accompagnée d'un curseur lumineux néon qui s'aligne automatiquement sur la hauteur de l'eau.
* **Panneau de statistiques complet :** Affichage de 4 tuiles d'informations clés (Niveau actuel, Entrées d'eau, Consommation, Autonomie restante).
* **Graphiques Sparklines :** Mini-graphiques temporels intégrés à chaque tuile de statistique avec effet de halo translucide et point final palpitant.
* **Statut dynamique :** Pied de cuve adaptatif affichant un code couleur et un message selon le niveau restant (*Critique*, *Faible*, *Normal*, *Plein*).
* **Éditeur de carte visuel :** Intégration complète de l'interface de configuration native de Home Assistant pour configurer vos entités sans toucher au code YAML.
* **Design Moderne :** Effets de flou d'arrière-plan (*Glassmorphism*), dégradés de couleurs soignés et mode responsive pour smartphones, tablettes et PC.

---

## 📸 Aperçu de la carte

![Nexus Cuve : une cuve remplie à 68 %, avec le volume, la pluie, les températures et les commandes](preview.png)

*Données de démonstration.*

---

## 🚀 Installation

### Méthode 1 : Via HACS (Recommandée)

1. Ouvrez **HACS** dans votre instance Home Assistant.
2. Cliquez sur les **3 petits points** en haut à droite, puis sélectionnez **Dépôts personnalisés** (*Custom repositories*).
3. Collez l'URL de votre dépôt GitHub : `https://github.com/xez7082/water-tank-card`
4. Sélectionnez la catégorie **Interface (Lovelace)** puis cliquez sur **Ajouter**.
5. Cherchez **Nexus Cuve**, cliquez dessus puis faites **Télécharger**.
6. Redémarrez Home Assistant ou videz le cache de votre navigateur.

### Méthode 2 : Installation Manuelle

1. Téléchargez le fichier `dist/water-tank-card.js` du dépôt.
2. Créez un dossier nommé `water-tank-card` dans votre répertoire `www` de Home Assistant : `/config/www/water-tank-card/`.
3. Placez-y ce fichier : il contient toute la carte.
4. Ajoutez la ressource dans votre tableau de bord Lovelace (*Paramètres* -> *Tableaux de bord* -> *3 points en haut à droite* -> *Ressources*) :
    * **URL :** `/local/water-tank-card/water-tank-card.js`
    * **Type de ressource :** `JavaScript Module`

---

## 🛠️ Configuration

1. Ouvrez un tableau de bord, puis cliquez sur **Modifier** et **Ajouter une carte**.
2. Cherchez **Nexus Cuve**.
3. Choisissez le capteur de niveau et la capacité de votre cuve. Le reste est facultatif.

### En YAML

```yaml
type: custom:water-tank-card
title: "Cuve d'eau de pluie"
subtitle: "Jardin"
capacity: 5000
tank_level_entity: sensor.cuve_niveau_pourcentage
```

### 📋 Options

| Option | Obligatoire | Description |
|---|---|---|
| `tank_level_entity` | Oui | Capteur du niveau, de 0 à 100 % |
| `capacity` | Non | Capacité en litres (2000 par défaut) |
| `title` | Non | Titre de la carte |
| `subtitle` | Non | Sous-titre |
| `tank_volume_entity` | Non | Volume en litres. Sans ce capteur, la carte le calcule |
| `inflow_entity` | Non | Pluie directe, en litres |
| `rain_entity` | Non | Précipitations, en mm |
| `temp_entity` | Non | Température extérieure |
| `depth_entity` | Non | Profondeur, en cm |
| `sensor_state_entity` | Non | État du capteur |
| `alert_entity` | Non | Alerte : la carte passe en rouge quand elle est active |
| `temperature_entities` | Non | Liste d'autres températures à afficher |
| `switch_entities` | Non | Liste de prises et de lumières à commander |
| `cover_entities` | Non | Liste de stores et de volets à commander |
| `camera_entities` | Non | Liste de caméras, affichées avec le bouton Caméras |

Les cases des options non réglées ne s'affichent pas. Sur une carte étroite, les mesures passent sous la cuve.

## 📄 Licence

Projet sous licence MIT, développé par xez7082. Une question ou un bug ? Ouvrez une *issue* ou passez sur le Discord Nexus.
