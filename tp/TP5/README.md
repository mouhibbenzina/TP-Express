# TP5 - Express + MongoDB API

## Lancer le projet

```bash
# Démarrer MongoDB (Docker)
sg docker -c "docker start mongodb"

# Démarrer le serveur
cd /media/mouhib-benzina/DATA/TP_Express/TP5
node app.js
# → http://localhost:3500
```

## Routes disponibles

| Méthode | URL | Action |
|---------|-----|--------|
| GET | `/etudiant` | Lister tous les étudiants |

## Ajouter des données

### Via mongosh (terminal)

```bash
# Dans un autre terminal
sg docker -c "docker exec -it mongodb mongosh"

# Dans mongosh :
use tp5
db.etudiants.insertOne({ Nom: "Bouzaien", Prenom: "Malek" })
db.etudiants.insertOne({ Nom: "Ben Ali", Prenom: "Ahmed" })
db.etudiants.insertOne({ Nom: "Trabelsi", Prenom: "Sarra" })

# Vérifier :
db.etudiants.find().pretty()
```

### Via curl (HTTP POST) — si tu ajoutes la route POST

```bash
curl -X POST http://localhost:3500/etudiant \
  -H "Content-Type: application/json" \
  -d '{"Nom":"Bouzaien","Prenom":"Malek"}'
```

## Fichiers du projet

- `app.js` — Point d'entrée Express (port 3500)
- `config/dbConn.js` — Connexion MongoDB
- `Models/Etudiant.js` — Schéma Mongoose
- `Controllers/Etudiantcontroller.js` — Fonctions CRUD
- `Routes/Route.js` — Définition des routes
- `.env` — URI MongoDB

## Notes

- MongoDB tourne dans Docker (mongo:4.4)
- CPU Celeron N3350 → pas d'AVX, MongoDB 5+ incompatible
- Mongoose 9.4.1 + Express 5 + body-parser
