import { createContext, useContext, useState } from "react";

type User = {
    _id?: string;
    name?: string;
    email?: string;
    username?: string;
    photo?: string;
};

type AuthContextType = {
    token: string | null;
    user: User | null;
    isLogin: boolean;
    setLogin: (newToken: string, userData?: User) => void;
    setUser: React.Dispatch<React.SetStateAction<User | null>>;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export function AuthContextProvider({ children }: { children: React.ReactNode }) {
    const [token, setToken] = useState<string | null>(() =>
        localStorage.getItem("userToken")
    );

    const [user, setUser] = useState<User | null>(() => {
        const stored = localStorage.getItem("userData");
        return stored ? JSON.parse(stored) : null;
    });

    const setLogin = (newToken: string, userData?: User) => {
        localStorage.setItem("userToken", newToken);
        setToken(newToken);

        if (userData) {
            localStorage.setItem("userData", JSON.stringify(userData));
            setUser(userData);
        }
    };

    const logout = () => {
        localStorage.removeItem("userToken");
        localStorage.removeItem("userData");
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{ token, user, isLogin: !!token, setLogin, logout, setUser }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
    return ctx;
}