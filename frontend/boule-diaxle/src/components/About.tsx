import about from "../assets/about.png";


function About() {
  return (
    <section className="py-20 px-6 md:px-16 bg-white">

      <div className="flex flex-col md:flex-row items-center gap-12">

        {/* IMAGE */}
        <div className="flex-1 flex justify-center">
          <img
            src={about}
            alt="about"
            className="w-full max-w-md md:max-w-lg"
          />
        </div>

        {/* TEXT */}
        <div className="flex-1">

          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            À propos de Boule Diaxle
          </h2>

          <p className="text-gray-600 mb-4">
            Boule Diaxle est une plateforme innovante conçue pour aider les citoyens
            à déclarer, rechercher et retrouver leurs pièces d'identité perdues ou trouvées.
          </p>

          <p className="text-gray-600 mb-6">
            Grâce à un système intelligent de correspondance (matching), les utilisateurs
            peuvent être rapidement informés lorsqu’un document similaire est retrouvé.
          </p>

          {/* FEATURES */}
          <div className="space-y-3">

            <div className="flex items-center gap-3">
              <span className="text-blue-600 text-xl">✔</span>
              <p className="text-gray-700">Déclaration rapide et simple</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-blue-600 text-xl">✔</span>
              <p className="text-gray-700">Matching automatique</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-blue-600 text-xl">✔</span>
              <p className="text-gray-700">Notifications en temps réel</p>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-blue-600 text-xl">✔</span>
              <p className="text-gray-700">Plateforme sécurisée</p>
            </div>

          </div>

        </div>
      </div>

    </section>
  );
}

export default About;