import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import NavbarDash from "../components/NavbarDash";

export default function MesDeclarations() {

  const [selected, setSelected] = useState<any>(null);
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const load = async () => {
    try {
      const res = await API.get("/declaration/my");
      setData(res.data);
    } catch (err) {
      console.error("Erreur chargement");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const handleDelete = async (id: number) => {
    if (!confirm("Supprimer cette déclaration ?")) return;

    await API.delete(`/declaration/${id}`);
    load();
  };

  return (
    <div className="flex">

      {/* SIDEBAR */}
      <Sidebar role="USER" />

      {/* MAIN */}
      <div className="flex-1 bg-gray-100 min-h-screen">

        {/* NAVBAR */}
        <NavbarDash />

        {/* CONTENT */}
        <div className="p-6">

          <h2 className="text-2xl font-bold mb-6">
            Mes déclarations
          </h2>

          {/* LOADING */}
          {loading && <p>Chargement...</p>}

          {/* EMPTY */}
          {!loading && data.length === 0 && (
            <div className="text-center text-gray-500 mt-20">
              Aucune déclaration pour le moment
            </div>
          )}

          {/* GRID */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {data.map((d) => (
              <div
                key={d.id}
                className="bg-white rounded-2xl shadow hover:shadow-lg transition overflow-hidden"
              >

                {/* IMAGE */}
                <img
                  src={`http://localhost:8080/uploads/${d.imageUrl}`}
                  className="h-48 w-full object-cover"
                />

                {/* CONTENT */}
                <div className="p-4 space-y-2">

                  <p className="font-semibold text-lg">
                    {d.typePiece}
                  </p>

                  <p className="text-gray-500 text-sm">
                    📍 {d.lieu}
                  </p>

                  <p className="text-xs text-gray-400">
                    {d.date}
                  </p>

                  {/* STATUS */}
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    d.statut === "PERDU"
                      ? "bg-red-100 text-red-600"
                      : "bg-green-100 text-green-600"
                  }`}>
                    {d.statut}
                  </span>

                  {/* BUTTONS */}
                  <div className="flex gap-2 mt-4">

                    <button
                      onClick={() => setSelected(d)}
                      className="flex-1 bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition text-sm"
                    >
                      Modifier
                    </button>

                    <button
                      onClick={() => handleDelete(d.id)}
                      className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600 transition text-sm"
                    >
                      Supprimer
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>

          {/* 🔥 MODAL MODIFICATION */}
      {selected && (
  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">

    <div className="bg-white p-6 rounded-xl w-full max-w-lg space-y-4">

      <h2 className="font-bold text-lg">
        Modifier la déclaration
      </h2>

      {/* NOM / PRENOM */}
      <div className="grid grid-cols-2 gap-4">
        <input
          value={selected.nom || ""}
          placeholder="Nom"
          onChange={(e) =>
            setSelected({ ...selected, nom: e.target.value })
          }
          className="p-2 border rounded"
        />

        <input
          value={selected.prenom || ""}
          placeholder="Prénom"
          onChange={(e) =>
            setSelected({ ...selected, prenom: e.target.value })
          }
          className="p-2 border rounded"
        />
      </div>

      {/* NUMERO */}
      <input
        value={selected.numeroCarte || ""}
        placeholder="Numéro de carte"
        onChange={(e) =>
          setSelected({ ...selected, numeroCarte: e.target.value })
        }
        className="w-full p-2 border rounded"
      />

      {/* DATE NAISSANCE */}
      <input
        type="date"
        value={selected.dateNaissance?.substring(0,10) || ""}
        onChange={(e) =>
          setSelected({ ...selected, dateNaissance: e.target.value })
        }
        className="w-full p-2 border rounded"
      />

      {/* TYPE */}
      <select
        value={selected.typePiece || ""}
        onChange={(e) =>
          setSelected({ ...selected, typePiece: e.target.value })
        }
        className="w-full p-2 border rounded"
      >
        <option>Carte d'identité</option>
        <option>Passeport</option>
        <option>Permis</option>
      </select>

      {/* LIEU + DATE */}
      <div className="grid grid-cols-2 gap-4">

        <input
          value={selected.lieu || ""}
          placeholder="Lieu"
          onChange={(e) =>
            setSelected({ ...selected, lieu: e.target.value })
          }
          className="p-2 border rounded"
        />

        <input
          type="date"
          value={selected.date?.substring(0,10) || ""}
          onChange={(e) =>
            setSelected({ ...selected, date: e.target.value })
          }
          className="p-2 border rounded"
        />

      </div>

      {/* IMAGE ACTUELLE */}
      {selected.imageUrl && (
        <img
          src={`http://localhost:8080/uploads/${selected.imageUrl}`}
          className="h-24 rounded"
        />
      )}

      {/* IMAGE */}
      <input
        type="file"
        onChange={(e) =>
          setSelected({
            ...selected,
            image: e.target.files?.[0],
          })
        }
      />

      {/* BUTTONS */}
      <div className="flex justify-end gap-3">

        <button
          onClick={() => setSelected(null)}
          className="px-4 py-2 border rounded"
        >
          Annuler
        </button>

        <button
          onClick={async () => {

            const formData = new FormData();

            formData.append("nom", selected.nom || "");
            formData.append("prenom", selected.prenom || "");
            formData.append("numeroCarte", selected.numeroCarte || "");
            formData.append("dateNaissance", selected.dateNaissance || "");

            formData.append("typePiece", selected.typePiece);
            formData.append("lieu", selected.lieu);
            formData.append("date", selected.date);

            if (selected.image) {
              formData.append("image", selected.image);
            }

            await API.put(`/declaration/${selected.id}`, formData);

            setSelected(null);
            load();

          }}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Enregistrer
        </button>

      </div>

    </div>
  </div>
)}

        </div>
      </div>
    </div>
  );
}