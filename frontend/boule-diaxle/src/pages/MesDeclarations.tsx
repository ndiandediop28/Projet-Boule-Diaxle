import { useEffect, useState } from "react";
import API from "../services/api";
import Sidebar from "../components/Sidebar";
import NavbarDash from "../components/NavbarDash";
import {
  MapPin,
  CalendarDays,
  Pencil,
  Trash2,
  Phone,
  PackageCheck,
  X,
  Save,
} from "lucide-react";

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
    <div className="flex bg-gray-100 min-h-screen">

      {/* SIDEBAR */}
      <Sidebar role="USER" />

      {/* MAIN */}
      <div className="flex-1">

        {/* NAVBAR */}
        <NavbarDash />

        {/* CONTENT */}
        <div className="p-4 md:p-8">

          {/* HEADER */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">

            <div>
              <h1 className="text-3xl font-bold text-gray-800">
                Mes déclarations
              </h1>

              <p className="text-gray-500 mt-1">
                Gérez vos pièces perdues et trouvées
              </p>
            </div>

            <div className="mt-4 md:mt-0 bg-white px-5 py-3 rounded-2xl shadow-sm border">
              <p className="text-sm text-gray-500">
                Total déclarations
              </p>

              <h2 className="text-2xl font-bold text-blue-600">
                {data.length}
              </h2>
            </div>

          </div>

          {/* LOADING */}
          {loading && (
            <div className="flex justify-center mt-20">
              <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          )}

          {/* EMPTY */}
          {!loading && data.length === 0 && (
            <div className="bg-white rounded-3xl shadow-sm p-12 text-center">

              <img
                src="https://cdn-icons-png.flaticon.com/512/7486/7486740.png"
                className="w-28 mx-auto mb-4 opacity-70"
              />

              <h2 className="text-xl font-semibold text-gray-700">
                Aucune déclaration
              </h2>

              <p className="text-gray-500 mt-2">
                Vous n’avez encore effectué aucune déclaration
              </p>

            </div>
          )}

          {/* GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7">

            {data.map((d) => (

              <div
                key={d.id}
                className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition duration-300 border border-gray-100"
              >

                {/* IMAGE */}
                <div className="relative">

                  <img
                    src={d.imageUrl}
                    className="h-56 w-full object-cover"
                  />

                  {/* TYPE */}
                  <div className="absolute top-4 left-4">

                    <span className={`px-4 py-1 rounded-full text-xs font-semibold shadow ${
                      d.typeDeclaration === "PERDU"
                        ? "bg-red-500 text-white"
                        : "bg-green-500 text-white"
                    }`}>
                      {d.typeDeclaration}
                    </span>

                  </div>

                </div>

                {/* BODY */}
                <div className="p-5">

                  {/* TITLE */}
                  <div className="mb-4">

                    <h2 className="text-xl font-bold text-gray-800">
                      {d.typePiece}
                    </h2>

                  </div>

                  {/* INFO */}
                  <div className="space-y-3 text-sm text-gray-600">

                    <div className="flex items-center gap-2">
                      <MapPin size={16} />
                      <span>{d.lieu}</span>
                    </div>

                    <div className="flex items-center gap-2">
                      <CalendarDays size={16} />
                      <span>{d.date}</span>
                    </div>

                  </div>

                  {/* STATUS */}
                  <div className="mt-5 flex flex-wrap gap-2">

                    {d.statutDeclaration === "EN_ATTENTE" && (
                      <span className="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full text-xs font-medium">
                        ⏳ En attente
                      </span>
                    )}

                    {d.statutDeclaration === "MATCH_TROUVE" && (
                      <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-medium">
                        ✅ Match trouvé
                      </span>
                    )}

                    {d.statutDeclaration === "RECUPERE" && (
                      <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium">
                        📦 Récupéré
                      </span>
                    )}

                  </div>

                  {/* ACTIONS */}
                  <div className="mt-6 flex flex-wrap gap-3">

                    <button
                      onClick={() => setSelected(d)}
                      className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-xl flex items-center justify-center gap-2 transition"
                    >
                      <Pencil size={16} />
                      Modifier
                    </button>

                    <button
                      onClick={() => handleDelete(d.id)}
                      className="flex-1 bg-red-500 hover:bg-red-600 text-white py-2.5 rounded-xl flex items-center justify-center gap-2 transition"
                    >
                      <Trash2 size={16} />
                      Supprimer
                    </button>

                  </div>

                  {/* CONTACT */}
                  {d.statutDeclaration === "MATCH_TROUVE" && (
                    <button
                      onClick={async () => {
                        try {

                          const res = await API.get(
                            `/declaration/${d.id}/contact`
                          );

                          alert(
                            `📧 Email: ${res.data.email}\n📞 Téléphone: ${res.data.telephone}`
                          );

                        } catch (err) {
                          console.error(err);
                        }
                      }}
                      className="w-full mt-4 bg-sky-500 hover:bg-sky-600 text-white py-2.5 rounded-xl flex items-center justify-center gap-2 transition"
                    >
                      <Phone size={16} />
                      Contacter
                    </button>
                  )}

                  {/* RECUPERE */}
                  {d.statutDeclaration === "MATCH_TROUVE" && (
                    <button
                      onClick={async () => {
                        try {

                          await API.put(`/declaration/${d.id}/recuperer`);

                          alert("Document marqué comme récupéré");

                          load();

                        } catch (err) {
                          console.error(err);
                        }
                      }}
                      className="w-full mt-3 bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl flex items-center justify-center gap-2 transition"
                    >
                      <PackageCheck size={16} />
                      Document récupéré
                    </button>
                  )}

                </div>

              </div>

            ))}

          </div>

        </div>
      </div>

      {/* MODAL */}
      {selected && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">

          <div className="bg-white rounded-3xl w-full max-w-2xl p-7 shadow-2xl animate-fadeIn">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">

              <h2 className="text-2xl font-bold text-gray-800">
                Modifier déclaration
              </h2>

              <button
                onClick={() => setSelected(null)}
                className="bg-gray-100 hover:bg-gray-200 p-2 rounded-full"
              >
                <X size={18} />
              </button>

            </div>

            {/* FORM */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

              <input
                value={selected.nom || ""}
                placeholder="Nom"
                onChange={(e) =>
                  setSelected({ ...selected, nom: e.target.value })
                }
                className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                value={selected.prenom || ""}
                placeholder="Prénom"
                onChange={(e) =>
                  setSelected({ ...selected, prenom: e.target.value })
                }
                className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                value={selected.numeroCarte || ""}
                placeholder="Numéro carte"
                onChange={(e) =>
                  setSelected({ ...selected, numeroCarte: e.target.value })
                }
                className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="date"
                value={selected.dateNaissance?.substring(0,10) || ""}
                onChange={(e) =>
                  setSelected({ ...selected, dateNaissance: e.target.value })
                }
                className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />

              <select
                value={selected.typePiece || ""}
                onChange={(e) =>
                  setSelected({ ...selected, typePiece: e.target.value })
                }
                className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option>Carte d'identité</option>
                <option>Passeport</option>
                <option>Permis</option>
              </select>

              <input
                value={selected.lieu || ""}
                placeholder="Lieu"
                onChange={(e) =>
                  setSelected({ ...selected, lieu: e.target.value })
                }
                className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
              />

              <input
                type="date"
                value={selected.date?.substring(0,10) || ""}
                onChange={(e) =>
                  setSelected({ ...selected, date: e.target.value })
                }
                className="p-3 border rounded-xl outline-none focus:ring-2 focus:ring-blue-500 md:col-span-2"
              />

            </div>

            {/* IMAGE */}
            {selected.imageUrl && (
              <img
                src={selected.imageUrl}
                className="h-52 w-full object-cover rounded-2xl mt-5"
              />
            )}

            <input
              type="file"
              className="mt-5 w-full border rounded-xl p-3"
              onChange={(e) =>
                setSelected({
                  ...selected,
                  image: e.target.files?.[0],
                })
              }
            />

            {/* BUTTONS */}
            <div className="flex justify-end gap-4 mt-7">

              <button
                onClick={() => setSelected(null)}
                className="px-5 py-3 rounded-xl border hover:bg-gray-100 transition"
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
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl flex items-center gap-2 transition"
              >
                <Save size={18} />
                Enregistrer
              </button>

            </div>

          </div>

        </div>
      )}

    </div>
  );
}