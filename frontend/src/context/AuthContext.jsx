import { onAuthStateChanged, signOut } from "firebase/auth";
import { createContext, useState, useEffect, useContext } from "react";
import { auth } from "../firebase/firebase.js";

// CONTENEDOR CON DATOS DEL USUARIO
const AuthContext = createContext(null)

// ENVUELVE LA APP Y GUARDA EL ESTADO
export const AuthProvider = ({ children }) => {

    // CIERRA LA SESION DE FIREBASE
    const logout = async () => {
        await signOut(auth)
    }

    // ALMACENA EL USUARIO
    const [user, setUser] = useState(null)

    // REVISA SI HAY UNA SESION GUARDADA
    const [loading, setLoading] = useState(true)


    // CONVIERTE EL USUARIO EN UN OBJETO NUEVO
    const formatUser = (firebaseUser) => {
        if (!firebaseUser) return null

        return {
            uid: firebaseUser.uid,
            email: firebaseUser.email,
            displayName: firebaseUser.displayName
        }
    }

    // FIREBASE NOS AVISA CADA VEZ QUE ALGUIEN INICIA/CIERRA SESION
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
            setUser(formatUser(firebaseUser))
            setLoading(false) // DEJA DE CARGAR
        })

        // AL DESMONTAR EL COMPONENTE DEJAMOS DE ESCUCHAR
        return unsubscribe
    }, [])

    // VUELVE A LEER LOS DATOS DESDE FIREBASE
    // SE USA PARA QUE EL NOMBRE APAREZCA DE INMEDIATO
    const refreshUser = async () => {
        if (!auth.currentUser) return

        await auth.currentUser.reload()
        setUser(formatUser(auth.currentUser))
    }

    return (
        <AuthContext.Provider value={{ user, loading, refreshUser, logout}}>
            {children}
        </AuthContext.Provider>
    )
}

// HOOK PARA USAR EL CONTEXTO FACILMENTE
// const { user } = useAuth()
export const useAuth = () => {
    const context = useContext(AuthContext)

    if (!context) {
        throw new Error("useAuth debe usarse dentro de un AuthProvider")
    }

    return context
}
