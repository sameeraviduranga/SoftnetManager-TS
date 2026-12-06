import { createContext } from "react";
import type { AuthContextType } from "../types/auth.types";


export const AuthContext = createContext<AuthContextType | null>(null);//Context eka empty container ekak withari.mekata data danne provider