import React, { useEffect, useMemo, useState, useCallback } from "react";
import { auth, provider } from "../lib/firebase";
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
  signInAnonymously,
  linkWithPopup,
} from "firebase/auth";
import { AuthCtx } from "./authContext";

export default function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [isAnonymous, setIsAnonymous] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (u) => {
      if (!u) {
        // No user → sign in anonymously
        const cred = await signInAnonymously(auth);
        setUser(cred.user);
        setIsAnonymous(true);
        setAuthLoading(false);
        return;
      }
      setUser(u);
      setIsAnonymous(u.isAnonymous);
      setAuthLoading(false);
    });
    return () => unsub();
  }, []);

  const login = useCallback(async () => {
    if (isAnonymous) {
      await linkWithPopup(auth.currentUser, provider);
    } else {
      await signInWithPopup(auth, provider);
    }
    // Refresh profile info
    await auth.currentUser.reload();
    const refreshedUser = auth.currentUser;
    setUser(refreshedUser);
    setIsAnonymous(refreshedUser.isAnonymous);
  }, [isAnonymous]);

  const logout = useCallback(async () => {
    await signOut(auth);
  }, []);

  const value = useMemo(
    () => ({ user, authLoading, login, logout, isAnonymous }),
    [user, authLoading, login, logout, isAnonymous]
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}
