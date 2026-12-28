const highlights = [
  "Convenient household and business pickups",
  "Transparent collection and payment tracking",
  "Responsible sorting and recycling records",
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <nav className="navbar">
        <a className="brand" href="/">GreenLoop</a>
        <div className="nav-links">
          <a href="#about">About us</a>
          <a href="#services">Services</a>
          <a href="#process">How it works</a>
          <a className="button button-light" href="/login">Login</a>
          <a className="button button-primary" href="/register">Register</a>
        </div>
      </nav>

      <section className="hero">
        <div>
          <p className="eyebrow">SMART COLLECTION · BETTER TOMORROW</p>
          <h1>Waste collection that keeps your community moving forward.</h1>
          <p className="hero-copy">Book a pickup, follow every step, and turn everyday waste into a measurable recycling impact.</p>
          <div className="actions">
            <a className="button button-primary" href="/register">Request a pickup</a>
            <a className="button button-outline" href="/services">Explore services</a>
          </div>
        </div>
        <div className="hero-art" aria-label="Illustration of a recycling bin and leaves" role="img">♻</div>
      </section>

      <section className="feature-grid" id="about">
        {highlights.map((highlight) => <article className="feature-card" key={highlight}>{highlight}</article>)}
      </section>

      <section className="process" id="process">
        <p className="eyebrow">ONE CLEAR PROCESS</p>
        <h2>From request to recycling, all in one place.</h2>
        <p>Customers, operators, and admins share one reliable workflow with visibility at every stage.</p>
      </section>
    </main>
  );
}
