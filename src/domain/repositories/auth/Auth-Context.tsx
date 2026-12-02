import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";
import { UserType } from "../user/user";

type AuthContextState = {
  authUser: UserType | null;
  isReady: boolean;
  saveUser: (user: UserType) => Promise<void>;
  removeUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextState>({
  authUser: null,
  isReady: false,
  saveUser: async () => {},
  removeUser: async () => {},
});

const AUTH_KEY = "user";

export const AuthContextProvider = ({ children }: PropsWithChildren) => {
  const [user, setUser] = useState<UserType | null>(null);
  const [isReady, setIsReady] = useState<boolean>(false);

  const saveUser = async (authUser: UserType) => {
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(authUser));
    setUser(authUser);
    router.replace("/");
  };

  const removeUser = async () => {
    await AsyncStorage.removeItem(AUTH_KEY);
    setUser(null);
  };

  const getStorageUser = async () => {
    try {
      const authUser = await AsyncStorage.getItem(AUTH_KEY);
      if (authUser) {
        setUser(JSON.parse(authUser));
      }
      console.log(authUser);
    } catch (error) {
      console.log(error);
    } finally {
      setIsReady(true);
    }
  };

  useEffect(() => {
    getStorageUser();
  }, []);

  return (
    <AuthContext.Provider
      value={{
        authUser: user,
        isReady: isReady,
        saveUser: saveUser,
        removeUser: removeUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = (): AuthContextState => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "O CONTEXTO de autenticação precisa estar dentro de um PROVIDER para ser utilizado.",
    );
  }

  return context;
};
