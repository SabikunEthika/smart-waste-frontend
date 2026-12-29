import RouteGuard from "../../components/route-guard";
export default function OperatorLayout({ children }: { children: React.ReactNode }) { return <RouteGuard role="OPERATOR">{children}</RouteGuard>; }
