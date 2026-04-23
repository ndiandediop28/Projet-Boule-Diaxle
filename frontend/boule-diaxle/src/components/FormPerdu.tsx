import { useState, useEffect } from "react";
import { Trash2, Camera, Upload } from "lucide-react";
import API from "../services/api";

export default function FormPerdu() {

  const [form, setForm] = useState<any>({});
  const [preview, setPreview] = useState<string | null>(null);
  const [errors, setErrors] = useState<any>({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview);
    };
  }, [preview]);

  const validate = () => {
    let newErrors: any = {};

    if (!form.nom) newErrors.nom = "Nom obligatoire";
    if (!form.prenom) newErrors.prenom = "Prénom obligatoire";
    if (!form.numeroCarte) newErrors.numeroCarte = "Numéro obligatoire";
    if (!form.dateNaissance) newErrors.dateNaissance = "Date naissance obligatoire";

    if (!form.typePiece) newErrors.type = "Type obligatoire";
    if (!form.lieu) newErrors.lieu = "Lieu obligatoire";
    if (!form.date) newErrors.date = "Date obligatoire";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) return;

    setLoading(true);

    const formData = new FormData();

    Object.keys(form).forEach((key) => {
      if (form[key]) formData.append(key, form[key]);
    });

    formData.append("statut", "PERDU");

    try {
      await API.post("/declaration/create", formData);

      setSuccess(true);
      handleReset();

      setTimeout(() => setSuccess(false), 3000);

    } catch (err) {
      alert("Erreur serveur");
    }

    setLoading(false);
  };

  const handleReset = () => {
    setForm({});
    setPreview(null);
    setErrors({});
  };

  const removeImage = () => {
    setForm({ ...form, image: null });
    setPreview(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">

      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-8 space-y-6 border border-red-100">

        {/* SUCCESS */}
        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded-xl text-center">
            ✅ Déclaration envoyée avec succès
          </div>
        )}

        {/* TITLE */}
        <h2 className="text-2xl font-bold text-gray-800">
          Déclarer une pièce perdue
        </h2>

        {/* NOM / PRENOM */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <input
              placeholder="Nom"
              onChange={(e) => setForm({ ...form, nom: e.target.value })}
              className="w-full p-3 border rounded-xl"
            />
            {errors.nom && <p className="text-red-500 text-xs">{errors.nom}</p>}
          </div>

          <div>
            <input
              placeholder="Prénom"
              onChange={(e) => setForm({ ...form, prenom: e.target.value })}
              className="w-full p-3 border rounded-xl"
            />
            {errors.prenom && <p className="text-red-500 text-xs">{errors.prenom}</p>}
          </div>

        </div>

        {/* NUMERO */}
        <div>
          <input
            placeholder="Numéro de la pièce ex: 123456789"
            onChange={(e) => setForm({ ...form, numeroCarte: e.target.value })}
            className="w-full p-3 border rounded-xl"
          />
          {errors.numeroCarte && <p className="text-red-500 text-xs">{errors.numeroCarte}</p>}
        </div>

        {/* DATE NAISSANCE */}
        <div>
          <input placeholder="Date de naissance"
            type="date" 
            onChange={(e) => setForm({ ...form, dateNaissance: e.target.value })}
            className="w-full p-3 border rounded-xl"
          />
          {errors.dateNaissance && <p className="text-red-500 text-xs">{errors.dateNaissance}</p>}
        </div>

        {/* TYPE */}
        <div>
          <select
            onChange={(e) => setForm({ ...form, typePiece: e.target.value })}
            className="w-full p-3 border rounded-xl"
          >
            <option value="">Type de pièce</option>
            <option>Carte d'identité</option>
            <option>Passeport</option>
            <option>Permis de conduire</option>
          </select>
          {errors.type && <p className="text-red-500 text-xs">{errors.type}</p>}
        </div>

        {/* LIEU + DATE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <div>
            <input
              placeholder="Lieu de perte"
              onChange={(e) => setForm({ ...form, lieu: e.target.value })}
              className="w-full p-3 border rounded-xl"
            />
            {errors.lieu && <p className="text-red-500 text-xs">{errors.lieu}</p>}
          </div>

          <div>
            <input placeholder="Date de perte"
              type="date"
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className="w-full p-3 border rounded-xl"
            />
            {errors.date && <p className="text-red-500 text-xs">{errors.date}</p>}
            
          </div>

        </div>
        

        {/* PHOTO */}
        <div className="space-y-2">

          <label className="text-sm font-medium text-gray-700">
            Photo (optionnelle)
          </label>

          {!form.image ? (
            <div className="border-2 border-dashed rounded-2xl p-10 text-center hover:bg-gray-50 transition">

              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setForm({ ...form, image: file });
                    setPreview(URL.createObjectURL(file));
                  }
                }}
                className="hidden"
                id="upload"
              />

              <label htmlFor="upload" className="cursor-pointer block">
                <div className="flex justify-center gap-4 text-gray-400 mb-3">
                  <Camera size={30} />
                  <Upload size={30} />
                </div>

                <p className="font-medium text-gray-600">
                  Ajouter une photo
                </p>

                <p className="text-sm text-gray-400">
                  Optionnelle — aide à améliorer la recherche
                </p>
              </label>

            </div>
          ) : (
            <div className="relative">

              <img
                src={preview || ""}
                className="w-full h-64 object-cover rounded-2xl"
              />

              <div className="absolute top-3 right-3 flex gap-2">

                <label className="bg-white p-2 rounded-full shadow cursor-pointer">
                  <Upload size={18} />
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setForm({ ...form, image: file });
                        setPreview(URL.createObjectURL(file));
                      }
                    }}
                    className="hidden"
                  />
                </label>

                <button
                  onClick={removeImage}
                  className="bg-red-500 text-white p-2 rounded-full"
                >
                  <Trash2 size={18} />
                </button>

              </div>

            </div>
          )}

        </div>

        {/* BUTTONS */}
        <div className="flex justify-between items-center pt-4">

          <button
            onClick={handleReset}
            className="text-gray-500 hover:text-gray-700"
          >
            Annuler
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="bg-red-600 text-white px-6 py-3 rounded-xl hover:bg-red-700 flex items-center gap-2"
          >
            {loading && (
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
            )}
            {loading ? "Envoi..." : "Déclarer"}
          </button>

        </div>

      </div>
    </div>
  );
}