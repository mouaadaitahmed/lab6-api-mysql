# Lab 6 - Intégration MySQL et gestion asynchrone avec Node.js

API REST de gestion de produits et de catégories avec Node.js, Express et MySQL. Les données du Lab 5, stockées en mémoire, sont maintenant persistées dans une base MySQL avec le driver `mysql2` en mode promesses, des requêtes paramétrées, `async/await`, des requêtes avancées et une transaction.

## Contenu

- Architecture en couches : Routes → Controllers → Services → Repositories → MySQL
- Pool de connexions `mysql2/promise`
- Requêtes paramétrées contre les injections SQL
- CRUD complet produits et catégories
- Recherche, filtres, tri et pagination sur les produits
- Création transactionnelle d'une catégorie avec un produit
- Validation des entrées avec `express-validator`
- Gestion centralisée des erreurs
- Scripts SQL de création du schéma et d'insertion des données
- Collection Postman

## Prérequis

- Node.js 18 ou supérieur
- npm
- MySQL 8 ou MariaDB
- Postman ou cURL

## Configuration

Créer la base de données et les tables :

```bash
mysql -u root -p < database/schema.sql
mysql -u root -p < database/seed.sql
```

Copier le fichier d'environnement et adapter les valeurs si nécessaire :

```bash
cp .env.example .env
```

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=product_db
```

## Lancement

```bash
npm install
npm start
```

Le serveur démarre sur `http://localhost:3000` après vérification de la connexion MySQL.

## Endpoints

### Produits

| Méthode | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/products` | Liste des produits avec recherche, filtres, tri et pagination |
| GET | `/api/products/:id` | Détail d'un produit |
| POST | `/api/products` | Créer un produit |
| POST | `/api/products/with-category` | Créer une catégorie et un produit dans une transaction |
| PUT | `/api/products/:id` | Mettre à jour un produit |
| PATCH | `/api/products/:id` | Mettre à jour partiellement un produit |
| DELETE | `/api/products/:id` | Supprimer un produit |

Paramètres de la liste des produits : `search`, `category_id`, `minPrice`, `maxPrice`, `inStock=true`, `sortBy` (`name`, `price`, `stock`, `created_at`), `order` (`ASC`, `DESC`), `page`, `limit`.

### Catégories

| Méthode | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/categories` | Liste des catégories avec le nombre de produits |
| GET | `/api/categories/:id` | Détail d'une catégorie |
| POST | `/api/categories` | Créer une catégorie |
| PUT | `/api/categories/:id` | Mettre à jour une catégorie |
| PATCH | `/api/categories/:id` | Mettre à jour partiellement une catégorie |
| DELETE | `/api/categories/:id` | Supprimer une catégorie, les produits liés gardent `category_id` à `NULL` |

## Exemples

Créer une catégorie :

```bash
curl -X POST http://localhost:3000/api/categories \
  -H "Content-Type: application/json" \
  -d '{"name":"Maison","description":"Articles pour la maison"}'
```

Créer un produit :

```bash
curl -X POST http://localhost:3000/api/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Clavier Mécanique","description":"Clavier mécanique AZERTY","price":89.99,"stock":20,"category_id":1}'
```

Recherche avancée avec filtres, tri et pagination :

```bash
curl "http://localhost:3000/api/products?search=laptop&minPrice=100&maxPrice=1500&inStock=true&sortBy=price&order=ASC&page=1&limit=10"
```

Création transactionnelle catégorie + produit :

```bash
curl -X POST http://localhost:3000/api/products/with-category \
  -H "Content-Type: application/json" \
  -d '{"category":{"name":"Jardin","description":"Articles de jardin"},"product":{"name":"Tondeuse Électrique","description":"Tondeuse électrique 1400W","price":179.99,"stock":8}}'
```

Mettre à jour un produit :

```bash
curl -X PATCH http://localhost:3000/api/products/1 \
  -H "Content-Type: application/json" \
  -d '{"price":1199.99,"stock":9}'
```

Supprimer un produit :

```bash
curl -X DELETE http://localhost:3000/api/products/1
```

## Tests avec Postman

Importer la collection `postman/LAB6 - Product API MySQL.postman_collection.json` dans Postman. La variable `baseUrl` vaut `http://localhost:3000`. La collection contient les dossiers Products, Categories, Advanced, Transaction et Errors.

## Structure du projet

```text
product-api/
├── index.js
├── package.json
├── .env.example
├── database/
│   ├── schema.sql
│   └── seed.sql
├── postman/
│   └── LAB6 - Product API MySQL.postman_collection.json
└── src/
    ├── config/
    │   └── db.js
    ├── controllers/
    │   ├── product.controller.js
    │   └── category.controller.js
    ├── middlewares/
    │   ├── errorHandler.js
    │   └── validate.js
    ├── repositories/
    │   ├── product.repository.js
    │   └── category.repository.js
    ├── routes/
    │   ├── product.routes.js
    │   └── category.routes.js
    └── services/
        ├── product.service.js
        └── category.service.js
```
