import { lazy, Suspense, useEffect, useState } from "react";

// Firebase Auth is heavy (~160 KB parsed on main thread) and is not needed
// to paint the hero. Defer it until after the first paint so the critical
// rendering path stays clear on mobile.
const AuthProvider = lazy(() => import("./AuthProvider.jsx"));

export default function AuthLazyProvider({ children }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return mounted ? (
    <Suspense fallback={children}>
      <AuthProvider>{children}</AuthProvider>
    </Suspense>
  ) : (
    children
  );
}
