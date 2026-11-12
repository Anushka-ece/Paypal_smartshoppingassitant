"use client";

import { useCallback, useEffect, useState } from "react";

const SESSION_KEY = "pennypilot_session_v1";

type Session = { token: string; role: string; family_id?: number };

export function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const saved = window.sessionStorage.getItem(SESSION_KEY);
      if (saved) {
        setSession(JSON.parse(saved) as Session);
      } else if (typeof window !== "undefined" && window.location.search) {
        const params = new URLSearchParams(window.location.search);
        const demo = params.get("demo_session");
        if (demo) {
          const parsed = JSON.parse(decodeURIComponent(demo)) as Session;
          window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(parsed));
          setSession(parsed);
        }
      }
    } catch {
      window.sessionStorage.removeItem(SESSION_KEY);
    } finally {
      setReady(true);
    }
  }, []);

  const save = useCallback((next: Session) => {
    window.sessionStorage.setItem(SESSION_KEY, JSON.stringify(next));
    setSession(next);
  }, []);

  const clear = useCallback(() => {
    window.sessionStorage.removeItem(SESSION_KEY);
    setSession(null);
  }, []);

  return { session, ready, save, clear };
}
