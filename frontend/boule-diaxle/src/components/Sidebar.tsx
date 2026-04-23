import { Link, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  FileText,
  Bell,
  Users,
  ClipboardList
} from "lucide-react";

export default function Sidebar({ role }: { role: string }) {

  const location = useLocation();

  const linkClass = (path: string) =>
    `flex items-center gap-3 p-3 rounded-lg cursor-pointer transition ${
      location.pathname === path
        ? "bg-white text-blue-700 font-semibold"
        : "hover:bg-blue-600"
    }`;

  return (
    <div className="w-64 min-h-screen bg-blue-700 text-white p-5 flex flex-col">

      {/* LOGO */}
      <h2 className="text-2xl font-bold mb-10">
        Boule Diaxle
      </h2>

      {/* MENU */}
      <div className="flex flex-col gap-2">

        {role === "USER" && (
          <>
            <Link to="/dashboard" className={linkClass("/dashboard")}>
              <LayoutDashboard size={20} />
              Dashboard
            </Link>

            <Link to="/declaration" className={linkClass("/declaration")}>
              <FileText size={20} />
              Déclarer
            </Link>

            <Link to="/mydeclarations" className={linkClass("/mydeclarations")}>
              <ClipboardList size={20} />
              Mes déclarations
            </Link>

            <Link to="/notifications" className={linkClass("/notifications")}>
              <Bell size={20} />
              Notifications
            </Link>
          </>
        )}

        {role === "ADMIN" && (
          <>
            <Link to="/admin/dashboard" className={linkClass("/admin/dashboard")}>
              <LayoutDashboard size={20} />
              Dashboard
            </Link>

            <Link to="/admin/users" className={linkClass("/admin/users")}>
              <Users size={20} />
              Utilisateurs
            </Link>

            <Link to="/admin/declarations" className={linkClass("/admin/declarations")}>
              <ClipboardList size={20} />
              Déclarations
            </Link>
          </>
        )}

      </div>

      {/* FOOTER */}
      <div className="mt-auto pt-10 text-sm text-gray-200">
        © 2026 Boule Diaxle
      </div>

    </div>
  );
}