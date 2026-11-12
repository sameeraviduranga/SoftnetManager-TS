import React from 'react'
import { AuthContext } from '@/core/context/AuthContext';
import { useContext } from 'react';

function useAuth() {

    const context = useContext(AuthContext);
    if (context === null) {
        throw new Error('useAuth must be used within AuthProvider');
    }
    return context;
}

export default useAuth