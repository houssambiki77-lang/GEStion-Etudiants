# GestEtud — MERN (MongoDB + Express + React + Node)

## Lancer sans Docker
```bash
# Terminal 1 : backend
cd backend
cp .env.example .env      # puis modifier MONGODB_URI si besoin
npm install
npm run seed              # crée l'admin + les 8 étudiants de départ
npm run dev               # API : http://localhost:5000/api

# Terminal 2 : frontend (à la racine)
npm install
npm run dev               # http://localhost:5173
```
Connexion : `admin@est.ma` / `admin123`

## Lancer avec Docker (MongoDB + backend + frontend)
```bash
docker compose up --build -d
docker compose exec backend npm run seed
# http://localhost:8080
```
