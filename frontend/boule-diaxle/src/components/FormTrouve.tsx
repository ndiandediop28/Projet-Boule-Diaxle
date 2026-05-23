import { useState, useEffect } from "react";
import { Trash2, Camera } from "lucide-react";
import { toast } from "react-toastify";

import API from "../services/api";

export default function FormTrouve() {

  const [type, setType] = useState("");
  const [lieu, setLieu] = useState("");
  const [date, setDate] = useState("");
  const [imageFill, setImageFill] = useState<File | null>(null);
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

    if (!type) newErrors.type = "Type obligatoire";
    if (!lieu) newErrors.lieu = "Lieu obligatoire";
    if (!date) newErrors.date = "Date obligatoire";
    if (!imageFill) newErrors.imageFill = "Image obligatoire";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (!validate()) {
      toast.warning("Veuillez remplir tous les champs ⚠️");
      return;
    }

    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("typePiece", type);
      formData.append("lieu", lieu);
      formData.append("date", date);
      formData.append("typeDeclaration", "TROUVE");

      if (imageFill) {
        formData.append("file", imageFill);
      }

      await API.post("/declaration/found", formData);

      toast.success("Déclaration envoyée avec succès ✅");
      handleReset();

      setTimeout(() => setSuccess(false), 3000);

    } catch (err) {
      toast.error("Erreur serveur ❌");
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setType("");
    setLieu("");
    setDate("");
    setImageFill(null);
    setPreview(null);
    setErrors({});
  };

  const removeImage = () => {
    setImageFill(null);
    setPreview(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-start md:items-center justify-center p-4 md:p-6">

      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg p-6 md:p-8 space-y-6 border border-green-100">

        {/* SUCCESS */}
        {success && (
          <div className="bg-green-100 text-green-700 p-3 rounded-xl text-center text-sm md:text-base">
            ✅ Déclaration envoyée avec succès
          </div>
        )}

        {/* HEADER */}
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-gray-800">
            Déclarer une pièce trouvée
          </h2>
          <p className="text-gray-500 text-xs md:text-sm mt-1">
            Tous les champs sont obligatoires
          </p>
        </div>

        {/* TYPE */}
        <div>
          <label className="text-sm font-medium">Type de pièce</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="mt-2 w-full p-3 border rounded-xl focus:ring-2 focus:ring-green-600"
          >
            <option value="">Choisir...</option>
            <option>Carte d'identité</option>
            <option>Passeport</option>
            <option>Permis de conduire</option>
          </select>
        </div>

        {/* GRID RESPONSIVE */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <input
            value={lieu}
            placeholder="Lieu"
            onChange={(e) => setLieu(e.target.value)}
            className="p-3 border rounded-xl w-full"
          />

          <input
            value={date}
            type="date"
            onChange={(e) => setDate(e.target.value)}
            className="p-3 border rounded-xl w-full"
          />

        </div>

        {/* PHOTO */}
        <div>

          {!imageFill ? (
            <div className="border-2 border-dashed rounded-xl p-6 md:p-8 text-center">

              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    setImageFill(file);
                    setPreview(URL.createObjectURL(file));
                  }
                }}
                className="hidden"
                id="upload"
              />

              <label htmlFor="upload" className="cursor-pointer">
                <Camera className="mx-auto mb-2" />
                <p className="text-sm md:text-base">
                  Ajouter une photo
                </p>
              </label>

            </div>
          ) : (
            <div className="relative">
              <img
                src={preview || ""}
                className="w-full h-40 md:h-52 object-cover rounded-xl"
              />

              <button
                onClick={removeImage}
                className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full"
              >
                <Trash2 size={16} />
              </button>
            </div>
          )}

        </div>

        {/* BUTTONS */}
        <div className="flex flex-col md:flex-row gap-3 justify-between">

          <button
            onClick={handleReset}
            className="w-full md:w-auto border px-6 py-3 rounded-xl hover:bg-gray-100"
          >
            Annuler
          </button>

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full md:w-auto bg-green-700 text-white px-6 py-3 rounded-xl"
          >
            {loading ? "Envoi..." : "Déclarer"}
          </button>

        </div>

      </div>
    </div>
  );
}