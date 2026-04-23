import {
  FileText,
  Cpu,
  Bell,
  Handshake
} from "lucide-react";

function HowMarche() {
  return (
    <section className="py-20 px-6 md:px-16 bg-gray-50">

      {/* TITLE */}
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
        Comment ça marche ?
      </h2>

      <p className="text-center text-gray-500 mb-12 max-w-xl mx-auto">
        Un processus simple, rapide et sécurisé pour retrouver vos documents.
      </p>

      {/* STEPS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* CARD */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition text-center group">

          <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition">
            <FileText size={26} />
          </div>

          <h3 className="font-semibold text-lg">
            Déclarer
          </h3>

          <p className="text-gray-500 mt-2 text-sm">
            Signalez une pièce perdue ou trouvée rapidement
          </p>

        </div>

        {/* CARD */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition text-center group">

          <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition">
            <Cpu size={26} />
          </div>

          <h3 className="font-semibold text-lg">
            Matching
          </h3>

          <p className="text-gray-500 mt-2 text-sm">
            Notre système compare automatiquement les données
          </p>

        </div>

        {/* CARD */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition text-center group">

          <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition">
            <Bell size={26} />
          </div>

          <h3 className="font-semibold text-lg">
            Notification
          </h3>

          <p className="text-gray-500 mt-2 text-sm">
            Vous êtes informé immédiatement en cas de correspondance
          </p>

        </div>

        {/* CARD */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-xl transition text-center group">

          <div className="w-14 h-14 mx-auto mb-4 flex items-center justify-center rounded-full bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition">
            <Handshake size={26} />
          </div>

          <h3 className="font-semibold text-lg">
            Récupération
          </h3>

          <p className="text-gray-500 mt-2 text-sm">
            Récupérez votre document en toute sécurité
          </p>

        </div>

      </div>

    </section>
  );
}

export default HowMarche;