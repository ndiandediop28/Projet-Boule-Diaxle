import { BrowserRouter } from "react-router-dom";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import ProtectedRoute from "./routes/ProtectedRoute";
import AdminDashboard from "./pages/AdminDashboard";
import DeclarationPage from "./pages/DeclarationPage";
import MesDeclarations from "./pages/MesDeclarations";
function App() {
  

  return    (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/mydeclarations" element={<MesDeclarations />} />
        <Route path="/declaration" element={<DeclarationPage />} />
        
      <Route
            path="/admin"
             element={
          <ProtectedRoute role="ADMIN">
           <AdminDashboard />
    </ProtectedRoute>
  }
/>

<Route
  path="/dashboard"
  element={
    <ProtectedRoute>
      <Dashboard />
    </ProtectedRoute>
  }
/>

      </Routes>
      

    </BrowserRouter>
  );
}

export default App
