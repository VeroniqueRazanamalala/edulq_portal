# Edulq Portal - Gestion des Contrats d'Apprentissage

Plateforme moderne de gestion des contrats d'apprentissage pour les centres de formation (CFA) et les entreprises.

## 🛠 Choix de la Stack Technique
- **Frontend** : React 19 + Material UI v6 + Tailwind CSS 4. (Vitesse de développement, UI premium et responsive).
- **Backend** : Node.js 22 + Express 5 + Prisma ORM. (Performance, typage robuste et facilité de maintenance).
- **Base de données** : MariaDB / MySQL. (Fiabilité et support standard des relations).
- **PDF** : PDFKit. (Contrôle précis de la mise en page Cerfa).

## 🏗 Architecture
Le projet suit une architecture Client-Serveur classique :
- **Client** : Application Single Page (SPA) communiquant via une API REST.
- **Serveur** : API Stateless protégée par JWT, utilisant Prisma pour l'accès aux données avec isolation multi-tenant.

```
[ Frontend (React/Vite) ] <─── HTTP/JSON (JWT) ───> [ Backend (Node/Express) ] <─── SQL ───> [ MariaDB ]
                                                          │
                                                          └─> [ PDFKit (Génération Cerfa) ]
```

## 📊 Modèle de Données
Le projet utilise une architecture **Multi-Tenant**. Chaque entité (Utilisateurs, Apprentis, Entreprises, Contrats) est liée à un `Tenant` via une clé étrangère `tenantId` pour assurer l'étanchéité des données.

```mermaid
erDiagram
    TENANT ||--o{ USER : "possède"
    TENANT ||--o{ APPRENTICE : "gère"
    TENANT ||--o{ COMPANY : "partenaire"
    TENANT ||--o{ CONTRACT : "émet"
    APPRENTICE ||--o{ CONTRACT : "signe"
    COMPANY ||--o{ CONTRACT : "signe"
```

## 🚀 Lancement Local

### Pré-requis
- Node.js v20+
- Une instance MariaDB/MySQL en cours d'exécution.

### Installation et démarrage (3 commandes)
1. **Installation** : `npm install --prefix backend && npm install --prefix frontend`
2. **Base de données** : `cd backend && npx prisma db push && npx prisma db seed`
3. **Lancement** : `npm run dev --prefix backend & npm run dev --prefix frontend`

## 🧪 Tests
Les tests peuvent être lancés via :
- Backend : `cd backend && npm test` (si configurés)
- Frontend : `cd frontend && npm test` (si configurés)

## 📡 Endpoints API
| Méthode | Endpoint | Description |
| :--- | :--- | :--- |
| **POST** | `/auth/login` | Authentification et réception du JWT |
| **GET** | `/apprentices` | Liste des apprentis du tenant |
| **POST** | `/apprentices` | Création d'un apprenti |
| **GET** | `/companies` | Liste des entreprises du tenant |
| **POST** | `/companies` | Création d'une entreprise |
| **GET** | `/contracts` | Liste des contrats du tenant |
| **POST** | `/contracts` | Création d'un contrat |
| **GET** | `/contracts/:id` | Détails d'un contrat |
| **POST** | `/contracts/:id/validate` | Validation d'un contrat (Brouillon -> Validé) |
| **GET** | `/contracts/:id/pdf` | Génération et téléchargement du PDF Cerfa |

## 🔑 Comptes de Test
- **Email** : `admin@edulq.fr`
- **Mot de passe** : `password123`

---
*Projet réalisé dans le cadre de l'évaluation technique Edulq.*