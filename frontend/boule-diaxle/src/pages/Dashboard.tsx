import { useEffect, useState } from "react";
import NavbarDash from "../components/NavbarDash";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

export default function Dashboard() {

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const [recent, setRecent] = useState<any[]>([]);

  const [stats, setStats] = useState({
    total: 0,
    perdu: 0,
    trouve: 0,
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    API.get("/declaration/my")
      .then((res) => {
        const data = res.data;

        setStats({
          total: data.length,
          perdu: data.filter((d: any) => d.typeDeclaration === "PERDU").length,
          trouve: data.filter((d: any) => d.typeDeclaration === "TROUVE").length,
          
        });
      })
      .catch(() => {
        console.error("Erreur chargement stats");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="flex">

      {/* SIDEBAR */}
      <Sidebar role="USER" />

      {/* MAIN */}
      <div className="flex-1 bg-gray-100 min-h-screen">
        <NavbarDash />

        <div className="p-6">

          {/* HEADER */}
          <h2 className="text-2xl font-bold mb-6">
            Bienvenue 👋 {user?.nom || "Utilisateur"}
          </h2>

          {/* LOADING */}
          {loading ? (
            <p>Chargement...</p>
          ) : (

            /* STATS */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              <div className="bg-white p-5 rounded-xl shadow hover:shadow-md transition">
                <p className="text-gray-500">Total</p>
                <h2 className="text-2xl font-bold">{stats.total}</h2>
              </div>

              <div className="bg-white p-5 rounded-xl shadow hover:shadow-md transition">
                <p className="text-gray-500">Objets perdus</p>
                <h2 className="text-2xl font-bold text-red-500">{stats.perdu}</h2>
              </div>

              <div className="bg-white p-5 rounded-xl shadow hover:shadow-md transition">
                <p className="text-gray-500">Objets trouvés</p>
                <h2 className="text-2xl font-bold text-green-600">{stats.trouve}</h2>
              </div>

            </div>

          )}



          {/* RECENT DECLARATIONS */}
          <div className="mt-10">

  <h3 className="text-xl font-semibold mb-4">
    Dernières déclarations
  </h3>

  <div className="bg-white rounded-xl shadow overflow-hidden">

    {recent.length === 0 ? (
      <p className="p-4 text-gray-500">
        Aucune déclaration récente
      </p>
    ) : (
      recent.map((d) => (
        <div
          key={d.id}
          className="flex items-center justify-between p-4 border-b hover:bg-gray-50"
        >

          <div className="flex items-center gap-4">

            <img
              src={`http://localhost:8080/uploads/${d.imageUrl}`}
              className="w-14 h-14 object-cover rounded-lg"
            />

            <div>
              <p className="font-semibold">
                {d.typePiece}
              </p>
              <p className="text-sm text-gray-500">
                {d.lieu}
              </p>
            </div>

          </div>

          <span className={`text-xs px-3 py-1 rounded-full ${
            d.typeDeclaration === "PERDU"
              ? "bg-red-100 text-red-600"
              : "bg-green-100 text-green-600"
          }`}>
            {d.typeDeclaration}
          </span>

        </div>
      ))
    )}

  </div>

</div>

        </div>
      </div>
    </div>
  );
}