import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem('auth_user');
        return stored ? JSON.parse(stored) : null;
    });

    function signIn(authResponse) {
        localStorage.setItem('auth_token', authResponse.token);
        const userData = {
            email: authResponse.email,
            firstName: authResponse.firstName,
            lastName: authResponse.lastName,
        };
        localStorage.setItem('auth_user', JSON.stringify(userData));
        setUser(userData);
    }

    function signOut() {
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
        setUser(null);
    }

    return (
        <AuthContext.Provider value={{ user, signIn, signOut }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    return useContext(AuthContext);
}
