'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface Profile {
    id: string;
    email: string;
    companyName: string;
    industry: string;
    description: string;
    website: string;
    plan: string;
    createdAt: string;
    sigilDna?: string;
    sigilSyntax?: string;
}

interface AuthContextType {
    isAuthenticated: boolean;
    isLoading: boolean;
    user: { email: string; sigilToken: string } | null;
    profile: Profile | null;
    login: (sigilToken: string, email: string) => void;
    logout: () => Promise<void>;
    checkSession: () => Promise<boolean>;
    refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isLoading, setIsLoading] = useState(true);
    const [user, setUser] = useState<{ email: string; sigilToken: string } | null>(null);
    const [profile, setProfile] = useState<Profile | null>(null);

    // Check session on mount
    useEffect(() => {
        checkSession();
    }, []);

    const login = (sigilToken: string, email: string) => {
        localStorage.setItem('sigilToken', sigilToken);
        localStorage.setItem('userEmail', email);
        setUser({ email, sigilToken });
        setIsAuthenticated(true);
    };

    const logout = async () => {
        const sigilToken = localStorage.getItem('sigilToken');

        if (sigilToken) {
            try {
                await fetch('/api/ai-fi/auth/sigil/logout', {
                    method: 'POST',
                    headers: {
                        'Authorization': `Bearer ${sigilToken}`,
                        'Content-Type': 'application/json'
                    }
                });
            } catch (error) {
                console.error('Logout error:', error);
            }
        }

        localStorage.removeItem('sigilToken');
        localStorage.removeItem('userEmail');
        setUser(null);
        setProfile(null);
        setIsAuthenticated(false);
    };

    const checkSession = async (): Promise<boolean> => {
        setIsLoading(true);

        const sigilToken = localStorage.getItem('sigilToken');
        const email = localStorage.getItem('userEmail');

        if (!sigilToken) {
            setIsAuthenticated(false);
            setIsLoading(false);
            return false;
        }

        try {
            const response = await fetch('/api/ai-fi/auth/sigil/session', {
                headers: {
                    'Authorization': `Bearer ${sigilToken}`
                }
            });

            if (!response.ok) {
                throw new Error('Session invalid');
            }

            const data = await response.json();

            setUser({ email: data.email, sigilToken: data.sigilToken });
            setProfile(data.profile);
            setIsAuthenticated(true);
            setIsLoading(false);
            return true;
        } catch (error) {
            console.error('Session check failed:', error);
            localStorage.removeItem('sigilToken');
            localStorage.removeItem('userEmail');
            setUser(null);
            setProfile(null);
            setIsAuthenticated(false);
            setIsLoading(false);
            return false;
        }
    };


    const refreshProfile = async () => {
        const sigilToken = localStorage.getItem('sigilToken');
        if (!sigilToken) return;

        try {
            const response = await fetch('/api/ai-fi/auth/sigil/session', {
                headers: {
                    'Authorization': `Bearer ${sigilToken}`
                }
            });

            if (response.ok) {
                const data = await response.json();
                setProfile(data.profile);
            }
        } catch (error) {
            console.error('Profile refresh failed:', error);
        }
    };

    return (
        <AuthContext.Provider
            value={{
                isAuthenticated,
                isLoading,
                user,
                profile,
                login,
                logout,
                checkSession,
                refreshProfile
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
