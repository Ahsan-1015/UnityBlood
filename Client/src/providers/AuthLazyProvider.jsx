import { lazy, Suspense, useEffect, useState, createContext } from "react";
import { AuthContext } from "./AuthProvider.jsx";

const AuthProvider = lazy(() => import("./AuthProvider.jsx"));

// Create a safe default context value to prevent crashes before mount
const defaultAuth = { user: null, loading: true };

export default function AuthLazyProvider({ children }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return mounted ? (
    <Suspense fallback={<AuthContext.Provider value={defaultAuth}>{children}</AuthContext.Provider>}>
      <AuthProvider>{children}</AuthProvider>
    </Suspense>
  ) : (
    <AuthContext.Provider value={defaultAuth}>{children}</AuthContext.Provider>
  );
}
