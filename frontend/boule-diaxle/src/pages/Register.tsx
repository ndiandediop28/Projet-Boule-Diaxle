import { useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";


export default function Register() {

  const navigate = useNavigate();

  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);

  const [errors, setErrors] = useState<any>({});

  //  VALIDATION LIVE
  const validate = () => {
    let newErrors: any = {};

    if (!nom) newErrors.nom = "Nom obligatoire";
    if (!prenom) newErrors.prenom = "Prénom obligatoire";

    if (!email) newErrors.email = "Email obligatoire";
    else if (!email.includes("@")) newErrors.email = "Email invalide";

    if (!telephone) newErrors.telephone = "Téléphone obligatoire";

    if (!password) newErrors.password = "Mot de passe obligatoire";
    else if (password.length < 6)
      newErrors.password = "Minimum 6 caractères";

    if (!confirmPassword)
      newErrors.confirmPassword = "Confirmation obligatoire";
    else if (password !== confirmPassword)
      newErrors.confirmPassword = "Ne correspond pas";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = async () => {

     if (!validate()) {
      toast.warning("Veuillez remplir tous les champs ⚠️");
      return;
    }

    setLoading(true);

    try {
      const res = await API.post("/auth/register", {
        nom,
        prenom,
        email,
        telephone,
        password,
      });

      toast.success(res.data.message);
      navigate("/login");

    } catch (err) {
      alert("Erreur inscription");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar /> 

      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 mt-30">

        <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg space-y-4">

          <h1 className="text-center text-2xl font-bold text-blue-600">
            Boule Diaxle
          </h1>

          <p className="text-center text-gray-500">
            Créer votre compte
          </p>

          {/* NOM PRENOM */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <input
                placeholder="Nom"
                value={nom}
                onChange={(e) => setNom(e.target.value)}
                className={`p-3 border rounded-xl w-full ${
                  errors.nom ? "border-red-500" : ""
                }`}
              />
              {errors.nom && <p className="text-red-500 text-xs">{errors.nom}</p>}
            </div>

            <div>
              <input
                placeholder="Prénom"
                value={prenom}
                onChange={(e) => setPrenom(e.target.value)}
                className={`p-3 border rounded-xl w-full ${
                  errors.prenom ? "border-red-500" : ""
                }`}
              />
              {errors.prenom && <p className="text-red-500 text-xs">{errors.prenom}</p>}
            </div>
          </div>

          {/* EMAIL */}
          <div>
            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={`p-3 border rounded-xl w-full ${
                errors.email ? "border-red-500" : ""
              }`}
            />
            {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
          </div>

          {/* TELEPHONE */}
          <div>
            <input
              placeholder="Téléphone"
              value={telephone}
              onChange={(e) => setTelephone(e.target.value)}
              className={`p-3 border rounded-xl w-full ${
                errors.telephone ? "border-red-500" : ""
              }`}
            />
            {errors.telephone && (
              <p className="text-red-500 text-xs">{errors.telephone}</p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="relative">
            <input
              type={show ? "text" : "password"}
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className={`p-3 border rounded-xl w-full ${
                errors.password ? "border-red-500" : ""
              }`}
            />
            <div
              onClick={() => setShow(!show)}
              className="absolute right-3 top-3 cursor-pointer"
            >
              {show ? <EyeOff size={18} /> : <Eye size={18} />}
            </div>
            {errors.password && (
              <p className="text-red-500 text-xs">{errors.password}</p>
            )}
          </div>

          {/* CONFIRM */}
          <div>
            <input
              type={show ? "text" : "password"}
              placeholder="Confirmer mot de passe"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className={`p-3 border rounded-xl w-full ${
                errors.confirmPassword ? "border-red-500" : ""
              }`}
            />
            {errors.confirmPassword && (
              <p className="text-red-500 text-xs">
                {errors.confirmPassword}
              </p>
            )}
          </div>

          {/* BUTTON */}
          <button
            onClick={handleRegister}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700"
          >
            {loading ? "Inscription..." : "S'inscrire"}
          </button>

          <p className="text-center text-sm">
            Déjà un compte ?{" "}
            <span
              onClick={() => navigate("/login")}
              className="text-blue-600 cursor-pointer"
            >
              Se connecter
            </span>
          </p>

        </div>
      </div>

      <Footer />
    </>
  );
}