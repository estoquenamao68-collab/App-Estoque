import * as SecureStore from "expo-secure-store";
import React, { createContext, useContext, useEffect, useState } from "react";

type User = {
  name: string;
  email: string;
};

type StoredUser = User & {
  password: string;
};

type AuthContextData = {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
  resetPassword: (email: string) => Promise<string>;
};

const AuthContext = createContext<AuthContextData | undefined>(undefined);

const USER_KEY = "@estoque:user";
const SESSION_KEY = "@estoque:session";

const memoryStorage: Record<string, string> = {};

async function secureGetItem(key: string) {
  try {
    return await SecureStore.getItemAsync(key);
  } catch {
    return memoryStorage[key] ?? null;
  }
}

async function secureSetItem(key: string, value: string) {
  try {
    await SecureStore.setItemAsync(key, value);
  } catch {
    memoryStorage[key] = value;
  }
}

async function secureDeleteItem(key: string) {
  try {
    await SecureStore.deleteItemAsync(key);
  } catch {
    delete memoryStorage[key];
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [storedUser, setStoredUser] = useState<StoredUser | null>(null);

  useEffect(() => {
    async function loadStorageData() {
      try {
        const defaultStoredUser: StoredUser = {
          name: "Administrador",
          email: "estoquenamao68@gmail.com",
          password: "estoque2025",
        };

        const storedUserData = await secureGetItem(USER_KEY);
        const storedSession = await secureGetItem(SESSION_KEY);

        const parsedUser = storedUserData
          ? JSON.parse(storedUserData)
          : defaultStoredUser;
        setStoredUser(parsedUser);

        if (!storedUserData) {
          await secureSetItem(USER_KEY, JSON.stringify(defaultStoredUser));
        }

        if (storedSession) {
          setUser(JSON.parse(storedSession));
        }
      } finally {
        setLoading(false);
      }
    }

    loadStorageData();
  }, []);

  const signIn = async (email: string, password: string) => {
    if (!storedUser) {
      throw new Error("Nenhum usuário cadastrado.");
    }

    if (storedUser.email !== email || storedUser.password !== password) {
      throw new Error("Email ou senha incorretos.");
    }

    const loggedUser: User = { name: storedUser.name, email: storedUser.email };
    setUser(loggedUser);
    await secureSetItem(SESSION_KEY, JSON.stringify(loggedUser));
  };

  const signUp = async (name: string, email: string, password: string) => {
    const newStoredUser: StoredUser = { name, email, password };
    await secureSetItem(USER_KEY, JSON.stringify(newStoredUser));
    await secureSetItem(SESSION_KEY, JSON.stringify({ name, email }));
    setStoredUser(newStoredUser);
    setUser({ name, email });
  };

  const signOut = async () => {
    setUser(null);
    await secureDeleteItem(SESSION_KEY);
  };

  const resetPassword = async (email: string) => {
    if (!storedUser || storedUser.email !== email) {
      throw new Error("Email não encontrado.");
    }

    return storedUser.password;
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, signIn, signUp, signOut, resetPassword }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }

  return context;
}
