import Navbar from "./Navbar";
import about from "../assets/about.png";

function Hero() {
  return (
    <div className="bg-white">

      <Navbar />

      {/* HERO */}
      <section className="pt-28 px-6 md:px-16 flex flex-col md:flex-row items-center justify-between min-h-screen">

        {/* LEFT */}
        <div className="max-w-xl text-center md:text-left">

          <h1 className="text-3xl md:text-5xl font-bold text-gray-900 leading-tight">
            Retrouvez facilement vos pièces d'identité perdues au Sénégal
          </h1>

          <p className="mt-4 text-gray-600 text-lg">
            Une plateforme sécurisée pour déclarer, rechercher et retrouver vos documents perdus rapidement.
          </p>

          {/* BUTTONS */}
          <div className="mt-8 flex flex-col md:flex-row gap-4 justify-center md:justify-start">

            <button className="bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-700 transition shadow">
              Déclarer une pièce
            </button>

            <button className="border border-gray-300 px-6 py-3 rounded-xl hover:bg-gray-100 transition">
              Rechercher une pièce
            </button>

          </div>
        </div>

        {/* RIGHT */}
        <div className="mt-10 md:mt-0 flex justify-center w-full">

          <img
            src={about}
            alt="illustration"
            className="w-full max-w-3xl mix-blend-multiply"
          />

        </div>

      </section>

    </div>
  );
}

export default Hero;