// Usage : npm run seed
// Crée le compte admin + les 8 étudiants de départ (seulement s'ils n'existent pas déjà).
import "dotenv/config";
import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import User from "./models/User.js";
import Etudiant from "./models/Etudiant.js";

const etudiantsDeDepart = [
  { nom: "Alami",   prenom: "Ahmed",   age: 20, filiere: "DAI" },
  { nom: "Benali",  prenom: "Sara",    age: 21, filiere: "DS"  },
  { nom: "Idrissi", prenom: "Youssef", age: 19, filiere: "DAI" },
  { nom: "Amrani",  prenom: "Salma",   age: 22, filiere: "DS"  },
  { nom: "Tazi",    prenom: "Omar",    age: 20, filiere: "DAI" },
  { nom: "Bennani", prenom: "Imane",   age: 21, filiere: "DAI" },
  { nom: "Chraibi", prenom: "Yassine", age: 19, filiere: "DS"  },
  { nom: "Lahlou",  prenom: "Meryem",  age: 20, filiere: "DAI" },
];

await connectDB();

const email = (process.env.ADMIN_EMAIL || "admin@est.ma").toLowerCase();
if (await User.findOne({ email })) {
  console.log("Admin déjà existant :", email);
} else {
  await User.create({
    nom: "Administrateur",
    prenom: "Admin",
    email,
    motDePasse: process.env.ADMIN_PASSWORD || "admin123",
    role: "Administrateur",
    etablissement: "EST Laâyoune",
    departement: "Informatique",
  });
  console.log("Admin créé :", email);
}

if ((await Etudiant.countDocuments()) === 0) {
  for (const e of etudiantsDeDepart) await Etudiant.create(e); // un par un => ids 1..8
  console.log("8 étudiants insérés");
} else {
  console.log("Des étudiants existent déjà, rien inséré");
}

await mongoose.disconnect();
