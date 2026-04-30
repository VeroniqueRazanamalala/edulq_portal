# Note d'Arbitrage - Projet Edulq Portal

## 1. Choix Structurants
- **Stack Technique** : React 19 + Vite (Frontend) et Node.js + Express + Prisma (Backend). Ce choix garantit une excellente productivité et une maintenance aisée grâce au typage fort (TypeScript).
- **Génération PDF** : Effectuée côté Backend avec `pdfkit`. Cela assure que le document final est immuable et généré avec les données certifiées du serveur, évitant toute manipulation côté client.
- **Multi-tenancy** : Isolation par `tenantId` sur toutes les tables. Chaque requête est filtrée au niveau de la couche Service pour garantir qu'un utilisateur ne voit que les données de son organisation.

## 2. Ce que nous avons choisi de ne pas faire
- **Signature électronique** : Hors périmètre. Le PDF généré comporte des zones de signature pour un paraphe manuel ou via un outil tiers.
- **Calcul dynamique de la tranche d'âge (Cas n°2)** : Nous avons choisi de calculer la rémunération basée sur l'âge de l'apprenti **à la date de signature/début du contrat**. Bien que la loi prévoie une revalorisation au mois anniversaire, cette complexité a été écartée pour la version 1.0 (MVP) afin de privilégier la robustesse des flux principaux.

## 3. Pièges identifiés et Hypothèses
- **Cas des 30 ans (Cas n°3)** : Le système bloque la création au-delà de 29 ans révolus. Cependant, nous avons intégré un message d'erreur informatif listant les exceptions (RQTH, sportifs de haut niveau, ou projet de création d'entreprise) pour guider l'utilisateur.
- **Conformité Cerfa** : Le modèle FA 13 est complexe. Nous avons arbitré pour une version "Annexe A" simplifiée qui reprend 100% des données obligatoires tout en restant lisible.

## 4. Analyse Critique et Évolutivité
- **Robustesse** : Le système est robuste sur la validation des données (Zod + Prisma). Cependant, le calcul du SMIC (1766.92€) est actuellement en dur dans le code. Une amélioration future serait de stocker ces constantes réglementaires en base de données.
- **Industrialisation** : Pour un passage à l'échelle, il faudrait ajouter une véritable gestion RBAC (Rôles), une suite de tests E2E avec Playwright, et une intégration CI/CD.
