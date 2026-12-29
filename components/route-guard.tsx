"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Role } from "../lib/api";

export default function RouteGuard({ role, children }: { role: Role; children: React.ReactNode }) { const router = useRouter(); useEffect(() => { const raw = localStorage.getItem("greenloop-user"); const demoMode = process.env.NODE_ENV !== "production" && process.env.NEXT_PUBLIC_DEMO_MODE !== "false"; if (!raw && demoMode) { localStorage.setItem("greenloop-token", "demo-token"); localStorage.setItem("greenloop-user", JSON.stringify({ role, name: role === "ADMIN" ? "GreenLoop Admin" : role === "OPERATOR" ? "Rafiq Hasan" : "Sabikun Alam" })); return; } if (!raw) { router.replace("/login"); return; } try { const user = JSON.parse(raw); if (user.role && user.role !== role) router.replace("/unauthorized"); } catch { localStorage.removeItem("greenloop-user"); router.replace("/login"); } }, [role, router]); return <>{children}</>; }
