import { Mail, Phone } from "lucide-react";

import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 md:px-16 py-12">

      <div className="grid grid-cols-1 md:grid-cols-4 gap-8">

        {/* LOGO */}
        <div>
          <h2 className="text-white text-xl font-bold mb-4">
            Boule Diaxle
          </h2>
          <p className="text-sm">
            Plateforme pour déclarer et retrouver vos pièces d'identité perdues en toute sécurité.
          </p>
        </div>

        {/* LIENS */}
        <div>
          <h3 className="text-white font-semibold mb-4">Navigation</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/">Accueil</Link></li>
            <li><Link to="/about">À propos</Link></li>
            <li><Link to="/declaration">Déclarer</Link></li>
            <li><Link to="/search">Rechercher</Link></li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-white font-semibold mb-4">Contact</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-center gap-2">
              <Mail size={16} /> contact@boulediaxle.com
            </li>
            <li className="flex items-center gap-2">
              <Phone size={16} /> +221 77 000 00 00
            </li>
          </ul>
        </div>

        {/* SOCIAL */}
        <div>
          <h3 className="text-white font-semibold mb-4">Suivez-nous</h3>

          <div className="flex gap-4">
            <div className="bg-gray-800 p-3 rounded-full hover:bg-blue-600 cursor-pointer transition">
              <Mail size={18} />
            </div>

            <div className="bg-gray-800 p-3 rounded-full hover:bg-pink-500 cursor-pointer transition">
              <Phone size={18} />
            </div>
          </div>
        </div>

      </div>

      {/* BOTTOM */}
      <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
        © {new Date().getFullYear()} Boule Diaxle — Tous droits réservés
      </div>

    </footer>
  );
}