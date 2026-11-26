import Reveal from "./Reveal";
import { site, busPhotos, services, clients, pricing } from "../siteConfig";

const inr = (n) => `₹${n.toLocaleString("en-IN")}`;

export default function Home() {
  const tel = site.phone.replace(/[^+\d]/g, "");
  return (
    <>
      <Reveal />

      <header className="nav">
        <div className="container nav-inner">
          <a href="#top" className="brand">
            <span className="brand-mark">SG</span>
            <span className="brand-name">{site.shortName}</span>
          </a>
          <nav>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#pricing">Pricing</a>
            <a href="#clients">Clients</a>
            <a href="#contact" className="nav-cta">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* Hero */}
        <section className="hero">
          <div className="container hero-grid">
            <div className="hero-text">
              <span className="pill fade-up">📍 {site.city}</span>
              <h1 className="fade-up d1">{site.name}</h1>
              <p className="lead fade-up d2">
                Dependable, organised and efficient employee commuting solutions
                for corporate organisations.
              </p>
              <div className="hero-actions fade-up d3">
                <a href="#contact" className="btn btn-primary">Get in Touch</a>
                <a href="#services" className="btn btn-ghost">Our Services</a>
              </div>
            </div>
            <div className="hero-img fade-up d2">
              <img
                src={busPhotos[0].src}
                alt="White Tata StarBus used for employee transportation"
              />
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <div className="container about">
            <h2 className="reveal">About Us</h2>
            <p className="reveal">
              {site.name} is a corporate transportation service provider based in{" "}
              {site.city}, dedicated to delivering dependable, organised and
              efficient employee commuting solutions.
            </p>
            <p className="reveal">
              We specialise in employee transportation for corporate organisations,
              focusing on punctuality, route coordination, operational efficiency
              and passenger convenience.
            </p>
            <p className="reveal">
              Our objective is to provide businesses with a reliable transportation
              partner that understands the importance of daily employee mobility and
              smooth transportation operations.
            </p>
            <div className="values reveal">
              <div><strong>Punctuality</strong><span>On time, every shift</span></div>
              <div><strong>Coordination</strong><span>Planned routes &amp; stops</span></div>
              <div><strong>Convenience</strong><span>Comfortable daily commute</span></div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="section alt">
          <div className="container">
            <h2 className="reveal center">Our Services</h2>
            <div className="cards">
              {services.map((s, i) => (
                <article
                  key={s.title}
                  className="card reveal"
                  style={{ transitionDelay: `${i * 80}ms` }}
                >
                  <div className="card-icon">{s.icon}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>

            {/* Pricing */}
            <div id="pricing" className="pricing">
              <h3 className="pricing-title reveal center">Pricing</h3>
              <p className="reveal center sub">
                Stop-wise pricing, per person. Pickup starts from{" "}
                <strong>{pricing.start}</strong> and ends at{" "}
                <strong>{pricing.end.name}</strong>, {pricing.end.address}.
              </p>

              <div className="route reveal">
                <ol className="stops">
                  {pricing.stops.map((s, i) => (
                    <li key={s.name} className="stop">
                      <span className="stop-dot" aria-hidden="true" />
                      <span className="stop-name">
                        {s.name}
                        {i === 0 && <span className="stop-tag">Start</span>}
                      </span>
                      <span className="stop-price">
                        {inr(s.price)}
                        <small>/ person</small>
                      </span>
                    </li>
                  ))}
                  <li className="stop stop-end">
                    <span className="stop-dot" aria-hidden="true" />
                    <span className="stop-name">
                      {pricing.end.name}
                      <span className="stop-tag">Drop point</span>
                      <span className="stop-addr">{pricing.end.address}</span>
                    </span>
                  </li>
                </ol>
              </div>

              <p className="reveal center pricing-note">
                Per-bus pricing ranges from {inr(pricing.perBus.min)} to{" "}
                {inr(pricing.perBus.max)}, depending on the number of employees in
                the bus.
              </p>
            </div>
          </div>
        </section>

        {/* Fleet */}
        <section id="fleet" className="section">
          <div className="container">
            <h2 className="reveal center">Our Fleet</h2>
            <p className="reveal center sub">
              Clean, well-maintained white Tata StarBus vehicles for daily employee
              commuting.
            </p>
            <div className="gallery">
              {busPhotos.map((p, i) => (
                <figure
                  key={p.src}
                  className="reveal"
                  style={{ transitionDelay: `${i * 100}ms` }}
                >
                  <img src={p.src} alt={`Tata StarBus: ${p.caption}`} loading="lazy" />
                  <figcaption>{p.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* Clients */}
        <section id="clients" className="section alt">
          <div className="container center">
            <h2 className="reveal">Our Corporate Clients</h2>
            <p className="reveal sub">Currently Serving</p>
            <div className="clients">
              {clients.map((c) => (
                <div key={c} className="client reveal">{c}</div>
              ))}
            </div>
            <p className="reveal client-note">
              We are proud to provide employee transportation services for personnel
              associated with Reliance Life Sciences Pvt. Ltd. in Nashik.
            </p>
          </div>
        </section>
      </main>

      {/* Contact */}
      <footer id="contact" className="contact">
        <div className="container center">
          <h2 className="reveal">Contact Us</h2>
          <p className="reveal sub light">
            Looking for a reliable employee transportation partner? Reach out to us.
          </p>
          <div className="contact-grid">
            <a href={`tel:${tel}`} className="contact-card reveal">
              <span className="contact-icon">📞</span>
              <span className="contact-label">Phone</span>
              <span className="contact-value">{site.phone}</span>
            </a>
            <a href={`mailto:${site.email}`} className="contact-card reveal">
              <span className="contact-icon">✉️</span>
              <span className="contact-label">Email</span>
              <span className="contact-value">{site.email}</span>
            </a>
          </div>
          <p className="copy">
            © {new Date().getFullYear()} {site.name}, {site.city}
          </p>
        </div>
      </footer>
    </>
  );
}
