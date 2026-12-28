import Link from "next/link";
export default function UnauthorizedPage() { return <main className="error-page"><span>403</span><h1>Access denied.</h1><p>You do not have permission to view this area.</p><Link className="button button-primary" href="/">Back home</Link></main>; }
