import React, { createContext, FC, PropsWithChildren, useEffect, useMemo, useState } from 'react';
import Appwrite from '../appwriteServices/service';

type AppContextType = {
  appwrite: Appwrite;
  isLoggedIn: boolean;
  setIsLoggedIn: (isLoggedIn: boolean) => void;
  currentUser: any;
  setCurrentUser: (user: any) => void;
};

export const AppwriteContext = createContext<AppContextType>({
  appwrite: new Appwrite(),
  isLoggedIn: false,
  setIsLoggedIn: () => { },
  currentUser: null,
  setCurrentUser: () => { },
});

export const AppwriteProvider: FC<PropsWithChildren> = ({ children }) => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);

  const appwrite = useMemo(() => new Appwrite(), []);

  useEffect(() => {
    const getUser = async () => {
      try {
        const user = await appwrite.getCurrentUser();
        if (user) {
          setCurrentUser(user);
          setIsLoggedIn(true);
        }
      } catch (error) {
        setCurrentUser(null);
        setIsLoggedIn(false);
      }
    };

    getUser();
  }, [appwrite]);

  const defaultValue = {
    appwrite,
    isLoggedIn,
    setIsLoggedIn,
    currentUser,
    setCurrentUser,
  };

  return (
    <AppwriteContext.Provider value={defaultValue}>
      {children}
    </AppwriteContext.Provider>
  );
};
