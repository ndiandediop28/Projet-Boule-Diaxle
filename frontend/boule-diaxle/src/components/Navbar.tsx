import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // 🔥 DETECT SCROLL
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const menu = [
    { name: "Accueil", path: "/" },
    { name: "À propos", path: "/about" },
    { name: "Déclarer", path: "/declaration" },
    { name: "Rechercher", path: "/search" },
    { name: "Contact", path: "/contact" },
  ];

  const linkClass = (path: string) =>
    `transition ${
      location.pathname === path
        ? "text-white font-semibold"
        : "hover:text-black"
    }`;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md backdrop-blur"
          : "bg-blue-700 text-white"
      }`}
    >

      <div className="flex items-center justify-between px-6 md:px-12 py-4">

        {/* LOGO */}
        <h1 className={`font-bold text-xl ${
          scrolled ? "text-blue-600" : "text-white"
        }`}>
          Boule Diaxle
        </h1>

        {/* MENU DESKTOP */}
        <ul className={`hidden md:flex gap-8 font-medium ${
          scrolled ? "text-blue-600" : "text-white"
        }`}>

          {menu.map((item) => (
            <Link key={item.name} to={item.path}>
              <li className={linkClass(item.path)}>
                {item.name}
              </li>
            </Link>
          ))}

        </ul>

        {/* BUTTON */}
        <div className="hidden md:block">
          <Link to="/login">
            <button className={`px-5 py-2 rounded-xl transition ${
              scrolled
                ? "bg-blue-600 text-white hover:bg-blue-700"
                : "border border-white text-white hover:bg-white hover:text-blue-600"
            }`}>
              Se connecter
            </button>
          </Link>
        </div>

        {/* BURGER */}
        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? (
              <X size={26} className={scrolled ? "text-black" : "text-white"} />
            ) : (
              <Menu size={26} className={scrolled ? "text-black" : "text-white"} />
            )}
          </button>
        </div>

      </div>

      {/* MOBILE MENU */}
      {isOpen && (
        <div className="md:hidden bg-white shadow px-6 pb-6 space-y-4">

          {menu.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              onClick={() => setIsOpen(false)}
            >
              <p className="text-gray-700 hover:text-blue-600">
                {item.name}
              </p>
            </Link>
          ))}

          <Link to="/login" onClick={() => setIsOpen(false)}>
            <button className="w-full bg-blue-600 text-white py-2 rounded-xl">
              Se connecter
            </button>
          </Link>

        </div>
      )}

    </nav>
  );
}