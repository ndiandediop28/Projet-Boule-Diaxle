import { useState } from "react";
import { LogOut, User, ChevronDown } from "lucide-react";

export default function NavbarDash() {

  const [open, setOpen] = useState(false);

  const user = JSON.parse(localStorage.getItem("user") || "{}");

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  return (
    <div className="flex justify-between items-center bg-white shadow px-6 py-4">

      {/* TITLE */}
      <h1 className="font-semibold text-lg text-gray-700">
        Dashboard
      </h1>

      {/* USER MENU */}
      <div className="relative">

        <div
          onClick={() => setOpen(!open)}
          className="flex items-center gap-3 cursor-pointer"
        >
          {/* AVATAR */}
          <div className="w-10 h-10 bg-blue-600 text-white flex items-center justify-center rounded-full">
            {user?.nom?.charAt(0) || "U"}
          </div>

          {/* NAME */}
          <span className="hidden md:block font-medium">
            {user?.nom || "Utilisateur"}
          </span>

          <ChevronDown size={18} />
        </div>

        {/* DROPDOWN */}
        {open && (
          <div className="absolute right-0 mt-3 w-48 bg-white shadow-lg rounded-xl p-2">

            <div className="flex items-center gap-2 p-2 hover:bg-gray-100 rounded cursor-pointer">
              <User size={16} />
              Profil
            </div>

            <div
              onClick={logout}
              className="flex items-center gap-2 p-2 hover:bg-red-100 text-red-600 rounded cursor-pointer"
            >
              <LogOut size={16} />
              Logout
            </div>

          </div>
        )}

      </div>

    </div>
  );
}