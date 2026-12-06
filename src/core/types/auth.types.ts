import type { JwtPayload } from "jwt-decode";

export interface LoginCredential{
    email: string;
    password: string;
    
}


export interface LoginResponseData {
    Token: string;
    RefreshToken: string;
}

export interface RefreshTokenResponseData {
    Token: string;
    RefreshToken: string;
}


export interface RegisterUserData {
    [key:string]:unknown;
}

export interface AuthContextType {
    user: AuthUser | null,
    Profile: unknown | null,
    //setUser,dont export
    initializing: boolean,
    loggingIn: boolean,
    registering: boolean,
    //setLoading,
    register: (userData: RegisterUserData) => Promise<any>,
    login: (credential: LoginCredential) => Promise<boolean>,
    logout: () => void,
    isAuthenticated: boolean
}

export interface AuthUser {
    id?: string;
    name?: string;
    email?: string;
    role?: string | string[];
    permissions?: string | string[];
}
export interface AccessTokenPayload extends JwtPayload{
    sub?: string;
    name?: string;
    email?: string;
    role?: string|string[];
    permission?:string| string[];
}