# Changelog - Open Class

Toutes les modifications notables de ce projet seront documentées dans ce fichier.

Le format est basé sur [Keep a Changelog](https://keepachangelog.com/fr/1.0.0/),
et ce projet adhère au [Semantic Versioning](https://semver.org/lang/fr/).

---

## [2.0.0] - 2024-12-18

### 🎨 Changements Majeurs - REBRANDING

#### Ajouté
- **Nouveau nom:** Open Class (remplace ClassHub)
- **Nouvelle palette:** Indigo/Purple/Pink (remplace Blue/Purple)
- **Nouveau gradient:** Indigo → Purple → Pink
- **Version affichée:** "Version 2.0" sur écran de connexion
- **Tagline:** "Inscription Légère • Suivi par Compétences"
- **Logo agrandi:** 20x20 pixels (vs 16x16 en V1)
- **Message inscription:** "Bienvenue dans Open Class !"
- **CTA amélioré:** "🚀 Inscrivez-vous en 30 secondes !"

#### Modifié
- Toutes les couleurs `blue-*` → `indigo-*`
- Gradient de fond: plus vibrant et moderne
- Composant principal: `ClassHub` → `OpenClass`
- Titres dashboards: "ClassHub" → "Open Class"
- Focus rings: `focus:ring-blue-500` → `focus:ring-indigo-500`

#### Design
- Interface premium avec gradients modernes
- Meilleure hiérarchie visuelle
- Emphase sur l'inscription légère
- Identité de marque forte et cohérente

---

## [1.0.0] - 2024-11-15

### 🎉 Version Initiale - ClassHub

#### Ajouté

##### Fonctionnalités Core
- **Inscription légère:** Nom + téléphone uniquement
- **Multi-rôles:** Étudiant, Enseignant, Coordinateur
- **Gestion de classes:** Création et codes d'accès
- **Devoirs/Activités:** Création et soumission
- **Quiz Live:** Avec statistiques temps réel
- **Pulse Check:** Sondages rapides
- **Suivi compétences:** Indicateurs 🟢🟡🔴
- **Vue coordinateur:** Matrice consolidée
- **Situations administratives:** Activités complexes

##### Technique
- React 18.2 + Vite 5.0
- Tailwind CSS 3.x
- Lucide React (icônes)
- API simulée pour développement
- Tests d'intégration Jest

##### Documentation
- README.md complet
- QUICKSTART.md
- API_DOCUMENTATION.md
- Tests d'intégration commentés

#### Infrastructure
- Configuration Vite optimisée
- Support Tailwind CSS
- Scripts de développement
- Structure projet professionnelle

---

## [En développement] - Roadmap

### V2.1 - Q1 2025
- [ ] Notifications push
- [ ] Export PDF compétences
- [ ] Thème sombre
- [ ] Mode hors ligne (PWA)
- [ ] Amélioration performance

### V2.5 - Q2 2025
- [ ] Application mobile (React Native)
- [ ] Gamification
- [ ] Badges de compétences
- [ ] Système de points
- [ ] Leaderboards

### V3.0 - Q3 2025
- [ ] IA pour suggestions personnalisées
- [ ] Analyse prédictive des difficultés
- [ ] Recommandations adaptatives
- [ ] Chatbot d'assistance
- [ ] Analytics avancés

---

## Notes de Version

### Migration V1 → V2

**Temps estimé:** 2-4 heures

**Breaking Changes:** Aucun (seulement rebranding)

**Actions requises:**
1. Renommer imports `ClassHub` → `OpenClass`
2. Mettre à jour couleurs si personnalisées
3. Tester interface utilisateur
4. Mettre à jour documentation

**Compatibilité:**
- ✅ API backend inchangée
- ✅ Structure BDD identique
- ✅ Tous les composants compatibles
- ✅ Tests existants fonctionnels

### Détails Techniques V2.0

#### Changements CSS
```diff
- className="bg-blue-600"
+ className="bg-indigo-600"

- className="text-blue-700"
+ className="text-indigo-700"

- className="focus:ring-blue-500"
+ className="focus:ring-indigo-500"
```

#### Changements Gradients
```diff
- bg-gradient-to-br from-blue-500 to-purple-600
+ bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500
```

#### Changements Textes
```diff
- <h1>ClassHub</h1>
+ <h1>Open Class</h1>

- "Plateforme Open Class"
+ "Inscription Légère • Suivi par Compétences"
```

---

## Statistiques de Version

### V2.0 (Open Class)
- **Lignes de code:** ~1500
- **Composants React:** 12
- **Couleurs uniques:** 15
- **Tests:** 25+
- **Documentation:** 8 fichiers

### V1.0 (ClassHub)
- **Lignes de code:** ~1300
- **Composants React:** 10
- **Couleurs uniques:** 10
- **Tests:** 20+
- **Documentation:** 5 fichiers

---

## Contributeurs

### V2.0
- 🎨 Design & Rebranding: Open Class Team
- 💻 Développement: Open Class Team
- 📝 Documentation: Open Class Team

### V1.0
- 💻 Développement initial: Development Team
- 🧪 Tests: QA Team
- 📚 Documentation: Tech Writers

---

## Liens

- [GitHub Repository](https://github.com/openclass/openclass)
- [Documentation](https://docs.openclass.com)
- [Website](https://openclass.com)
- [Support](mailto:support@openclass.com)

---

## Convention de Versioning

```
MAJOR.MINOR.PATCH

MAJOR: Changements incompatibles de l'API
MINOR: Ajout de fonctionnalités rétrocompatibles
PATCH: Corrections de bugs rétrocompatibles
```

**Exemple:**
- `2.0.0` → Rebranding majeur (V2)
- `2.1.0` → Nouvelles fonctionnalités (notifications, PWA)
- `2.1.1` → Correction de bugs
- `3.0.0` → IA et changements architecturaux majeurs

---

*Dernière mise à jour: 18 décembre 2024*
