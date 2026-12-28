import { useAuth } from "../context/AuthContext";
import { Navigate } from "react-router";
import LoadingScreen from "./LoadingScreen";

const GuestRoute = ({ children }) => {
  
    const { user, loading } = useAuth()

    if (loading) {
        return <LoadingScreen />
    }

    // SI HAY USUARIO, DIRECTO AL DASHBOARD
    if (user) {
        return <Navigate to="/dashboard" replace/>
    }

    return children
}

export default GuestRoute