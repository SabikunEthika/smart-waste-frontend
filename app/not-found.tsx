import Link from "next/link";
export default function NotFound() { return <main className="error-page"><span>404</span><h1>That page is off the route.</h1><p>Let’s get you back to a useful place.</p><Link className="button button-primary" href="/">Back home</Link></main>; }
