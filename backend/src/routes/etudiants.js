import { Router } from "express";
import Etudiant from "../models/Etudiant.js";
import { protect } from "../middleware/auth.js";

const router = Router();
router.use(protect);

const champs = (body) => {
  const out = {};
  for (const c of ["nom", "prenom", "age", "filiere", "email"]) {
    if (body[c] !== undefined) out[c] = body[c];
  }
  return out;
};

const lireId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) return res.status(400).json({ message: "Identifiant invalide" });
  req.numero = id;
  next();
};

// GET /api/etudiants  -> tableau de tous les étudiants
router.get("/", async (req, res, next) => {
  try {
    res.json(await Etudiant.find().sort({ numero: 1 }));
  } catch (err) {
    next(err);
  }
});

// POST /api/etudiants
router.post("/", async (req, res, next) => {
  try {
    const etudiant = await Etudiant.create(champs(req.body));
    res.status(201).json(etudiant);
  } catch (err) {
    next(err);
  }
});

// PUT /api/etudiants/:id
router.put("/:id", lireId, async (req, res, next) => {
  try {
    const etudiant = await Etudiant.findOneAndUpdate({ numero: req.numero }, champs(req.body), {
      new: true,
      runValidators: true,
    });
    if (!etudiant) return res.status(404).json({ message: "Étudiant introuvable" });
    res.json(etudiant);
  } catch (err) {
    next(err);
  }
});

// DELETE /api/etudiants/:id
router.delete("/:id", lireId, async (req, res, next) => {
  try {
    const etudiant = await Etudiant.findOneAndDelete({ numero: req.numero });
    if (!etudiant) return res.status(404).json({ message: "Étudiant introuvable" });
    res.json({ message: "Étudiant supprimé" });
  } catch (err) {
    next(err);
  }
});

export default router;
