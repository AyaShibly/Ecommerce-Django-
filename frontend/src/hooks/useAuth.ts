"use client";

import { useEffect, useState } from "react";
import { authService } from "@/services/auth.service";
import { clearTokens, getAccessToken, setTokens } from "@/lib/auth";
import type { LoginPayload, RegisterPayload, UserProfile } from "@/types";

export function useAuth() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  async function loadProfile() {
    if (!getAccessToken()) {
      setUser(null);
      setLoading(false);
      return;
    }
    try {
      const profile = await authService.profile();
      setUser(profile);
    } catch {
      clearTokens();
      setUser(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadProfile();
    window.addEventListener("auth-change", loadProfile);
    return () => window.removeEventListener("auth-change", loadProfile);
  }, []);

  async function login(payload: LoginPayload) {
    const tokens = await authService.login(payload);
    setTokens(tokens);
    await loadProfile();
  }

  async function register(payload: RegisterPayload) {
    await authService.register(payload);
    await login({ username: payload.username, password: payload.password });
  }

  function logout() {
    clearTokens();
    setUser(null);
  }

  return { user, loading, login, register, logout, refresh: loadProfile, isAuthenticated: Boolean(user) };
}
