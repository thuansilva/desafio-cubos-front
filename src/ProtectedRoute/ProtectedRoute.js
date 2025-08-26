import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthProvider";

export default function ProtectedRoute({ children }) {
  const { token } = useContext(AuthContext);

  if (!token) {
    // Redireciona automaticamente para login
    return <Navigate to="/" replace />;
  }

  return children; // Renderiza o componente protegido
}
