import { useEffect, useState } from "react";
import NavbarDash from "../components/NavbarDash";
import Sidebar from "../components/Sidebar";
import API from "../services/api";

export default function AdminDashboard() {

  const [stats, setStats] = useState<any>({
    total: 0,
    matches: 0,
    recuperes: 0,
  });

  const [users, setUsers] = useState<any[]>([]);
  const [declarations, setDeclarations] = useState<any[]>([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {

    try {

      // 📊 Stats
      const statsRes = await API.get("/admin/stats");
      setStats(statsRes.data);

      // 👥 Users
      const usersRes = await API.get("/admin/users");
      setUsers(usersRes.data);

      // 📋 Declarations
      const declarationsRes = await API.get("/admin/declarations");
      setDeclarations(declarationsRes.data);

    } catch (err) {
      console.error(err);
    }
  };

  const deleteDeclaration = async (id: number) => {

    const confirmDelete = window.confirm(
      "Voulez-vous supprimer cette déclaration ?"
    );

    if (!confirmDelete) return;

    try {

      await API.delete(`/admin/declarations/${id}`);

      alert("✅ Déclaration supprimée");

      loadData();

    } catch (err) {
      console.error(err);
      alert("Erreur suppression");
    }
  };

  return (

    <div className="flex">

      {/* SIDEBAR */}
      <Sidebar role="ADMIN" />

      {/* CONTENT */}
      <div className="flex-1 bg-gray-100 min-h-screen">

        <NavbarDash />

        <div className="p-6 space-y-10">

          <h2 className="text-3xl font-bold">
            ⚙️ Dashboard Admin
          </h2>

          {/* STATS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            <div className="bg-white p-6 rounded-2xl shadow">
              <h3 className="text-gray-500 mb-2">
                📋 Déclarations
              </h3>

              <p className="text-4xl font-bold">
                {stats.total}
              </p>
            </div>

            <div className="bg-green-100 p-6 rounded-2xl shadow">
              <h3 className="text-green-700 mb-2">
                🔥 Matches
              </h3>

              <p className="text-4xl font-bold">
                {stats.matches}
              </p>
            </div>

            <div className="bg-blue-100 p-6 rounded-2xl shadow">
              <h3 className="text-blue-700 mb-2">
                📦 Récupérés
              </h3>

              <p className="text-4xl font-bold">
                {stats.recuperes}
              </p>
            </div>

          </div>

          {/* USERS */}
          <div>

            <h2 className="text-2xl font-bold mb-4">
              👥 Utilisateurs
            </h2>

            <div className="bg-white rounded-2xl shadow p-4">

              {users.length === 0 ? (

                <p>Aucun utilisateur</p>

              ) : (

                users.map((u) => (

                  <div
                    key={u.id}
                    className="border-b py-3"
                  >
                    <p className="font-semibold">
                      {u.nom} {u.prenom}
                    </p>

                    <p className="text-gray-500">
                      {u.email}
                    </p>
                  </div>

                ))
              )}

            </div>
          </div>

          {/* DECLARATIONS */}
          <div>

            <h2 className="text-2xl font-bold mb-4">
              📋 Déclarations
            </h2>

            <div className="bg-white rounded-2xl shadow p-4 space-y-4">

              {declarations.length === 0 ? (

                <p>Aucune déclaration</p>

              ) : (

                declarations.map((d) => (

                  <div
                    key={d.id}
                    className="border rounded-xl p-4 flex justify-between items-center"
                  >

                    <div>

                      <p className="font-bold">
                        {d.nom} {d.prenom}
                      </p>

                      <p className="text-gray-500">
                        {d.typePiece}
                      </p>

                      <p className="text-sm">
                        {d.typeDeclaration}
                      </p>

                      <p className="text-sm font-semibold">
                        {d.statutDeclaration}
                      </p>

                    </div>

                    <button
                      onClick={() => deleteDeclaration(d.id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
                    >
                      🚫 Supprimer
                    </button>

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