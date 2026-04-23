import NavbarDash from "../components/NavbarDash";
import Sidebar from "../components/Sidebar";
import DeclarationCard from "../components/DeclarationCard";
import FormTrouve from "../components/FormTrouve";
import FormPerdu from "../components/FormPerdu";
import { useState } from "react";

export default function DeclarationPage() {
  const [type, setType] = useState("");

  return (
    <div className="flex">

      {/* SIDEBAR */}
      <Sidebar role="USER" />

      {/* MAIN */}
      <div className="flex-1 bg-gray-100 min-h-screen">

        {/* NAVBAR */}
        <NavbarDash />

        {/* CONTENT */}
        <div className="p-6 md:p-10">

          {/* HEADER */}
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-2xl md:text-3xl font-bold">
              Déclaration d'objet
            </h1>

            {/* BACK BUTTON */}
            {type && (
              <button
                onClick={() => setType("")}
                className="bg-gray-200 px-4 py-2 rounded-lg hover:bg-gray-300 transition"
              >
                ← Retour
              </button>
            )}
          </div>

          {/* 🟦 CHOIX */}
          {!type && (
            <div className="max-w-5xl mx-auto">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div className="transform hover:scale-105 transitionn border-2 border-red-100 rounded-xl">
                  <DeclarationCard
                    title="OBJET PERDU"
                    description="Déclarez un objet que vous avez perdu"
                    onClick={() => setType("perdu")}
                  />
                </div>

                <div className="transform hover:scale-105 transition border-2 border-green-100 rounded-xl">
                  <DeclarationCard
                    title="OBJET TROUVÉ"
                    description="Déclarez un objet que vous avez trouvé"
                    onClick={() => setType("trouve")}
                  />
                </div>

              </div>

            </div>
          )}

          {/* 🟩 FORM PERDU */}
          {type === "perdu" && (
            <div className="flex justify-center mt-6">
              <FormPerdu />
            </div>
          )}

          {/* 🟩 FORM TROUVÉ */}
          {type === "trouve" && (
            <div className="flex justify-center mt-6">
              <FormTrouve />
            </div>
          )}

        </div>
      </div>
    </div>
  );
}