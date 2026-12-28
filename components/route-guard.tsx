"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import type { Role } from "../lib/api";

export default function RouteGuard({ role, children }: { role: Role; children: React.ReactNode }) { const router = useRouter(); useEffect(() => { const raw = localStorage.getItem("greenloop-user"); if (!raw && process.env.NEXT_PUBLIC_DEMO_MODE !== "true") { router.replace("/login"); return; } try { const user = JSON.parse(raw ?? "{}"); if (user.role && user.role !== role) router.replace("/unauthorized"); } catch { router.replace("/login"); } }, [role, router]); return <>{children}</>; }
