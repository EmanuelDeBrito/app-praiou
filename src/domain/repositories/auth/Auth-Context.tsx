import { useStorageContext } from "@/infra/storage/Storage-Provider";
import { router, SplashScreen } from "expo-router";
import {
  createContext,
  PropsWithChildren,
  useContext,
  useEffect,
  useState,
} from "react";
import { UserType } from "../user/user";

SplashScreen.preventAutoHideAsync();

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
  const storage = useStorageContext();

  const [user, setUser] = useState<UserType | null>(null);
  const [isReady, setIsReady] = useState<boolean>(false);

  const saveUser = async (authUser: UserType) => {
    await storage.setItem(AUTH_KEY, authUser);
    setUser(authUser);
    router.replace("/");
  };

  const removeUser = async () => {
    await storage.removeItem(AUTH_KEY);
    setUser(null);
  };

  const getStorageUser = async () => {
    try {
      const authUser = await storage.getItem<UserType>(AUTH_KEY);
      if (authUser) {
        setUser(authUser);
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

  useEffect(() => {
    if (isReady) {
      SplashScreen.hide();
    }
  }, [isReady]);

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
