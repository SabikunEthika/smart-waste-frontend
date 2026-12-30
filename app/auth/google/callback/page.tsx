"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { normalizeRole } from "../../../../lib/api";

export default function GoogleCallbackPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  useEffect(() => {
    const hash = new URLSearchParams(window.location.hash.slice(1));
    const token = hash.get("token");
    const encodedUser = hash.get("user");
    if (!token || !encodedUser) {
      setError("Google sign-in did not return an account");
      return;
    }
    try {
      const user = JSON.parse(encodedUser) as { role: string };
      user.role = normalizeRole(user.role);
      localStorage.setItem("greenloop-token", token);
      localStorage.setItem("greenloop-user", JSON.stringify(user));
      window.history.replaceState(null, "", window.location.pathname);
      router.replace(user.role === "ADMIN" ? "/admin/dashboard" : user.role === "OPERATOR" ? "/operator/dashboard" : "/dashboard");
    } catch {
      setError("Unable to complete Google sign-in");
    }
  }, [router]);

  return <main className="auth-page"><div className="auth-card"><div className="auth-heading"><p className="eyebrow">GOOGLE SIGN-IN</p><h2>{error || "Completing sign-in…"}</h2>{error && <p><a href="/login">Return to login</a></p>}</div></div></main>;
}
