import { useContext } from "react";
import { AuthContext } from "../context/authContext";

// HOOK PARA LEER LOS DATOS DE AUTENTICACION
// const { user, loading, refreshUser, logout} = useAuth()

export const useAuth = () => {
    const context = useContext(AuthContext)

    // ERROR SI SE USA FUERA DEL PROVIDER
    if (!context) {
        throw new Error("useAuth debe usarse dentro de un AuthProvider")
    }
    return context
}