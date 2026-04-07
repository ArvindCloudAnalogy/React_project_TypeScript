import { createContext, useEffect, useState, type ReactNode } from 'react';
import { registerUser, loginUser } from '../api/auth';

interface User {
    _id?: string;
    username?: string;
    email: string;
}

interface AuthResponse {
    success?: boolean;
    message?: string;
    token?: string;
    user?: User;
}

interface UserContextType {
    user: User | null;
    token: string | null;
    addUser: (data: any) => Promise<AuthResponse>;
    login: (data: any) => Promise<AuthResponse>;
    logout: () => void;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

interface UserProviderProps {
    children: ReactNode;
}

const UserProvider = ({ children }: UserProviderProps) => {
    const [user, setUser] = useState<User | null>(() => {
        const savedUser = localStorage.getItem("user");
        return savedUser ? JSON.parse(savedUser) : null;
    });
    const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));

    useEffect(() => {
        if (user) {
            localStorage.setItem("user", JSON.stringify(user));
        } else {
            localStorage.removeItem("user");
        }
    }, [user]);

    useEffect(() => {
        if (token) {
            localStorage.setItem("token", token);
        } else {
            localStorage.removeItem("token");
        }
    }, [token]);

    const addUser = async (data: any): Promise<AuthResponse> => {
        try {
            const res = await registerUser(data);
            return res.data;
        } catch (error) {
            console.error(error);
            return { success: false, message: "Server error" };
        }
    };

    const login = async (data: any): Promise<AuthResponse> => {
        try {
            const res = await loginUser(data);
            if (res?.data?.token) {
                setToken(res.data.token);

                const responseUser = res.data.user ?? {};
                const username =
                    responseUser.username ??
                    data.username ??
                    (data.email ? data.email.split("@")[0] : undefined);
                const email = responseUser.email ?? data.email ?? "";

                setUser({
                    ...responseUser,
                    username,
                    email,
                });
            }
            return res.data;
        } catch (error) {
            console.error(error);
            return { success: false, message: "Login Failed" };
        }
    };

    const logout = () => {
        setUser(null);
        setToken(null);
    };

    return (
        <UserContext.Provider value={{ user, token, addUser, login, logout }}>
            {children}
        </UserContext.Provider>
    );
};

export default UserProvider;
