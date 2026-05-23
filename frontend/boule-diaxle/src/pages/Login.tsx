import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import API from "../services/api";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { Eye, EyeOff } from "lucide-react";
import { toast } from "react-toastify";


export default function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async () => {

    if (!email || !password) {
      toast.warning("Veuillez remplir tous les champs ⚠️");
      return;
      
    }

    toast.dismiss();
    setError("");

    try {
      const res = await API.post("/auth/login", { email, password });

      const data = res.data;

      localStorage.setItem("user", JSON.stringify(data));
      localStorage.setItem("token", data.token);

      if (data.role === "ADMIN") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }

    } catch (err: any) {
      setError("Email ou mot de passe incorrect");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gray-100 mt-10 px-4">

        <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

          {/* TITLE */}
          <h1 className="text-center text-2xl font-bold text-blue-600">
            Boule Diaxle
          </h1>

          <p className="text-center text-gray-500 mt-2 mb-6">
            Connectez-vous à votre compte
          </p>

          {/* ERROR */}
          {error && (
            <div className="bg-red-100 text-red-600 p-2 rounded mb-4 text-sm text-center">
              {error}
            </div>
          )}

          {/* EMAIL */}
          <input
            type="email"
            placeholder="Adresse e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full mb-4 p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
          />

          {/* PASSWORD */}
          <div className="relative mb-4">
            <input
              type={show ? "text" : "password"}
              placeholder="Mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border rounded-xl focus:ring-2 focus:ring-blue-500 outline-none"
            />

            <div
              onClick={() => setShow(!show)}
              className="absolute right-3 top-3 cursor-pointer text-gray-500"
            >
              {show ? <EyeOff size={20} /> : <Eye size={20} />}
            </div>
          </div>

          {/* BUTTON */}
          <button
            onClick={handleLogin}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-xl hover:bg-blue-700 transition curser pointer"
          >
            {loading ? "Connexion..." : "Se connecter"}
          </button>

          {/* LINKS */}
          <div className="mt-4 text-sm flex justify-between text-blue-600">
            <span className="cursor-pointer hover:underline">
              Mot de passe oublié ?
            </span>
          </div>

          <p className="text-center text-sm text-gray-600 mt-6">
            Pas de compte ?{" "}
            <Link to="/register">
              <span className="text-blue-600 hover:underline">
                Créer un compte
              </span>
            </Link>
          </p>

        </div>
      </div>

      <Footer />
    </>
  );
}