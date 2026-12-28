import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router";
import LoadingScreen from "./LoadingScreen";

// PROTEGE LAS PAGINAS PRIVADAS
// SOLO PASAN LOS USUARIOS AUTENTICADOS
const ProtectedRoute = ({ children }) => {

    const { user, loading } = useAuth()

    if (loading) {
        return <LoadingScreen />
    }

    // REPLACE EVITAR QUE EL BOTON ATRAS LO REGRESE A ESTA PAGINA
    if (!user) {
        return <Navigate to="/login" replace/>
    }
  return children
}

export default ProtectedRoute