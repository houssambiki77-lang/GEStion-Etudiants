import { Router } from "express";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import { protect } from "../middleware/auth.js";

const router = Router();

const signer = (user) =>
  jwt.sign({ id: user._id.toString() }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });

// POST /api/auth/login
router.post("/login", async (req, res, next) => {
  try {
    const email = String(req.body.email || "").trim().toLowerCase();
    const motDePasse = String(req.body.motDePasse || "");

    const user = email ? await User.findOne({ email }).select("+motDePasse") : null;
    if (!user || !(await user.comparerMotDePasse(motDePasse))) {
      return res.status(401).json({ message: "Email ou mot de passe incorrect" });
    }
    res.json({ token: signer(user), utilisateur: user });
  } catch (err) {
    next(err);
  }
});

// GET /api/auth/me
router.get("/me", protect, (req, res) => res.json(req.user));

// PUT /api/auth/me
router.put("/me", protect, async (req, res, next) => {
  try {
    for (const c of ["nom", "prenom", "email", "role", "etablissement", "departement"]) {
      if (req.body[c] !== undefined) req.user[c] = req.body[c];
    }
    await req.user.save();
    res.json(req.user);
  } catch (err) {
    next(err);
  }
});

export default router;
