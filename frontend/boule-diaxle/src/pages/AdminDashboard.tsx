import NavbarDash from "../components/NavbarDash";
import Sidebar from "../components/Sidebar";
export default function AdminDashboard() {

  return (
    <div className="flex">

      <Sidebar role="ADMIN" />

      <div className="flex-1 bg-gray-100 min-h-screen">
        <NavbarDash />

        <div className="p-6">

          <h2 className="text-2xl font-bold mb-6">Admin Panel ⚙️</h2>

          <div className="grid grid-cols-3 gap-6">

            <div className="bg-white p-5 rounded shadow">
              <h3 className="text-gray-500">Utilisateurs</h3>
              <p className="text-2xl font-bold">120</p>
            </div>

            <div className="bg-white p-5 rounded shadow">
              <h3 className="text-gray-500">Déclarations</h3>
              <p className="text-2xl font-bold">45</p>
            </div>

            <div className="bg-white p-5 rounded shadow">
              <h3 className="text-gray-500">Objets trouvés</h3>
              <p className="text-2xl font-bold">20</p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
}