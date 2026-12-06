import React, { Children, useEffect, useRef } from 'react'
import { useState } from 'react';
import { useMemo } from 'react';
import { AuthContext } from './AuthContext';
import * as authservice from '@/core/api/authenticationService'
import { jwtDecode, type JwtPayload } from 'jwt-decode';
import { tokenService } from '../services/tokenService';
import type { AccessTokenPayload, AuthContextType, AuthUser, LoginCredential, RegisterUserData } from '../types/auth.types';

interface AuthProviderProps{
    children: React.ReactNode;
}





//type UserData = Record<string, unknown>;



function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<AuthUser | null>(null);
    const [Profile, setProfile] = useState<unknown|null>(null);
    const [initializing, setInitializing] = useState<boolean>(true)
    const [registering, setRegistering] = useState<boolean>(false)
    const [loggingIn, setLoggingIn] = useState<boolean>(false)
    const restorePromiseRef = useRef<Promise<void> | null>(null);
    //const [loading, setLoading] = useState(false);

    useEffect(() => {
        restoreUser();

    }, []);

    const setUserFromAccessToken = async (accessToken:string):Promise<void> => {
        const decoded = jwtDecode<AccessTokenPayload>(accessToken);
        //console.log(decoded)
        setUser({
            id: decoded.sub,
            name: decoded.name,
            email: decoded.email,
            role: decoded.role,
            permissions: decoded.permission
        });

        await loadCurrentUser();


    }

    const loadCurrentUser = async (): Promise<void> => {
        const response = await authservice.getCurrentUser();

        if (response.IsSuccess) {
            setProfile(response.Data);

        }



    }



    const restoreUser = async () :Promise<void>=> {
        if (restorePromiseRef.current) {
            return restorePromiseRef.current;
        }
        restorePromiseRef.current = (async () => {

            try {
                const refreshToken = tokenService.getRefreshToken();
                if (!refreshToken) {
                    return;
                }

                const response = await authservice.refreshToken()
                await setUserFromAccessToken(response.Data.Token);



            } catch (error:unknown) {//if toke corrupt exception happens
                console.error(
                    "Session restore failed",
                    error
                );
                authservice.logout();
                setUser(null);
                setProfile(null)
            } finally {
                setInitializing(false);
                // Request complete වුණාට පස්සේ
                // ref එක clear කරනවා.
                restorePromiseRef.current = null;
            }
        })();
        return restorePromiseRef.current;
    }

    //============================================
    //register
    //============================================

    const register = async (userData:RegisterUserData): Promise<any> => {
        setRegistering(true);
        try {
            const response = await authservice.registerUser(userData);
            return response;
        } finally {
            setRegistering(false);
        }
    }

    //============================================
    //login
    //============================================

    const login = async (credential:LoginCredential): Promise<boolean> => {
        setLoggingIn(true);

        try {

            const response = await authservice.login(credential);
            await setUserFromAccessToken(response.Data.Token);

            return true;
        } finally {

            setLoggingIn(false);
        }
    }



    //============================================
    //logout
    //============================================

    const logout = ():void => {
        authservice.logout();
        setUser(null);
        setProfile(null);
    }

    const value = useMemo(() => ({
        user,
        Profile,
        //setUser,dont export
        initializing,
        loggingIn,
        registering,
        //setLoading,
        register,
        login,
        logout,
        isAuthenticated: !!user
    }), [user,Profile, initializing, loggingIn]);


    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthProvider