import { createContext } from "react";

interface AuthContextType {
    user: any | null,
    Profile: any | null,
    //setUser,dont export
    initializing: boolean,
    loggingIn: boolean,
    registering: boolean,
    //setLoading,
    register: (userData: any) => Promise<any>,
    login: (credential: any) => Promise<boolean>,
    logout: () => void,
    isAuthenticated: boolean
}

export const AuthContext = createContext<AuthContextType | null>(null);//Context eka empty container ekak withari.mekata data danne provider