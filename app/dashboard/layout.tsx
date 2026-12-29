import RouteGuard from "../../components/route-guard";
export default function CustomerLayout({ children }: { children: React.ReactNode }) { return <RouteGuard role="CUSTOMER">{children}</RouteGuard>; }
