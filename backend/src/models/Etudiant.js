import mongoose from "mongoose";

export const FILIERES = ["DAI", "DS"];

// Compteur pour garder des ids simples : 1, 2, 3 ... (comme dans l'application d'origine)
const compteurSchema = new mongoose.Schema({ _id: String, seq: { type: Number, default: 0 } });
const Compteur = mongoose.models.Compteur || mongoose.model("Compteur", compteurSchema);

const etudiantSchema = new mongoose.Schema(
  {
    numero: { type: Number, unique: true, index: true },
    nom: { type: String, required: [true, "Le nom est obligatoire"], trim: true },
    prenom: { type: String, required: [true, "Le prénom est obligatoire"], trim: true },
    age: {
      type: Number,
      required: [true, "L’âge est obligatoire"],
      min: [1, "L’âge doit être supérieur à 0"],
    },
    filiere: {
      type: String,
      required: [true, "La filière est obligatoire"],
      enum: { values: FILIERES, message: "Filière invalide (DAI ou DS)" },
    },
    email: { type: String, trim: true, lowercase: true, default: "" },
  },
  { timestamps: true }
);

etudiantSchema.pre("validate", async function () {
  if (this.isNew && this.numero == null) {
    const c = await Compteur.findOneAndUpdate(
      { _id: "etudiant" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    this.numero = c.seq;
  }
});

// Le front reçoit { id, nom, prenom, age, filiere, email } — comme avant
etudiantSchema.set("toJSON", {
  transform: (_doc, ret) => ({
    id: ret.numero,
    nom: ret.nom,
    prenom: ret.prenom,
    age: ret.age,
    filiere: ret.filiere,
    email: ret.email,
  }),
});

export default mongoose.model("Etudiant", etudiantSchema);
