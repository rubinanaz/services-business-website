import { Link, NavLink, useLocation } from "react-router-dom";
import { company, navItems, services } from "../data/siteData";
import { useEffect, useState } from "react";

function TopBar() {
  // REAL INFO: Email: rubinanaz787@gmail.com - should be clickable and open Gmail compose with the correct address.
  // Phone: +92 3136241575
  // Address: "Mumtazabad, Multan" should open Google Maps in a new tab when clicked.

  // Function to open Gmail compose in new tab with the correct email address
  const handleGmailClick = (e) => {
    e.preventDefault();
    window.open(
      "https://mail.google.com/mail/?view=cm&fs=1&to=rubinanaz787@gmail.com",
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="topbar">
      <div className="container topbar-inner">
        {/* Icon-only row for phones & narrow screens */}
        <div className="topbar-compact" aria-label="Quick contact">
          <a
            className="topbar-icon"
            href="tel:+923136241575"
            aria-label="Call +92 3136241575"
          >
            <i className="fa-solid fa-phone" />
          </a>
          <a
            className="topbar-icon"
            href="mailto:rubinanaz787@gmail.com"
            aria-label="Email rubinanaz787@gmail.com"
            onClick={handleGmailClick}
          >
            <i className="fa-solid fa-envelope" />
          </a>
          <a
            className="topbar-icon"
            href="https://www.google.com/maps/search/?api=1&query=Mumtazabad,+Multan"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View Mumtazabad, Multan on Google Maps"
          >
            <i className="fa-solid fa-location-dot" />
          </a>
        </div>

        {/* Full text row for tablet & desktop */}
        <div className="topbar-full">
          <div className="item topbar-email">
            <span className="ico"><i className="fa-solid fa-envelope" /></span>
            <a
              href="mailto:rubinanaz787@gmail.com"
              className="topbar-link"
              aria-label="Email rubinanaz787@gmail.com"
              onClick={handleGmailClick}
            >
              rubinanaz787@gmail.com
            </a>
          </div>
          <div className="item topbar-address">
            <span className="ico"><i className="fa-solid fa-location-dot" /></span>
            <a
              href="https://www.google.com/maps/search/?api=1&query=Mumtazabad,+Multan"
              target="_blank"
              rel="noopener noreferrer"
              className="topbar-link"
              aria-label="View Mumtazabad, Multan on Google Maps"
            >
              Mumtazabad, Multan
            </a>
          </div>
          <div className="item topbar-phone">
            <span className="ico"><i className="fa-solid fa-phone" /></span>
            <a
              href="tel:+923136241575"
              className="topbar-link topbar-link-phone"
              aria-label="Call +92 3136241575"
            >
              +92 3136241575
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <Link className="brand" to="/">
            <span className="brand-mark"><i className="fa-solid fa-bolt" /></span>
            <span className="brand-name">
              <strong>{company.name}</strong>
              <span>{company.type}</span>
            </span>
          </Link>

          <nav className="nav" aria-label="Primary navigation">
            <div className="mega">
              <a className="nav-link mega-btn" href="#" onClick={(e) => e.preventDefault()}>
                <span style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Mega Menu</span>
                <i className="fa-solid fa-caret-down" />
              </a>
              <div className="mega-panel">
                <div className="cols">
                  <div>
                    <div className="mega-title">Company</div>
                    <div className="mega-item">
                      <Link to="/about">About Us</Link>
                      <p>Story, vision, certifications and business values.</p>
                    </div>
                    <div className="mega-item" style={{ marginTop: 12 }}>
                      <Link to="/team">Team</Link>
                      <p>Meet the experts behind every repair.</p>
                    </div>
                  </div>
                  <div>
                    <div className="mega-title">Services</div>
                    <div className="mega-item">
                      <Link to="/services">Services</Link>
                      <p>Panel repair, short circuits, lighting and more.</p>
                    </div>
                    <div className="mega-item" style={{ marginTop: 12 }}>
                      <Link to="/projects">Projects</Link>
                      <p>Completed work and featured installations.</p>
                    </div>
                  </div>
                  <div>
                    <div className="mega-title">More</div>
                    <div className="mega-item">
                      <Link to="/pricing">Pricing</Link>
                      <p>Clear plans for different service needs.</p>
                    </div>
                    <div className="mega-item" style={{ marginTop: 12 }}>
                      <Link to="/blog">Blog</Link>
                      <p>Tips and updates from the repair team.</p>
                    </div>
                    <div className="mega-item" style={{ marginTop: 12 }}>
                      <Link to="/contact">Contact</Link>
                      <p>Request a quote or schedule a visit.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </nav>

          <div className="header-cta">
            <a
              className="header-phone-mobile"
              href="tel:+923136241575"
              aria-label="Call +92 3136241575"
            >
              <i className="fa-solid fa-phone" />
            </a>
            <button className="hamburger" onClick={() => setOpen(true)} aria-label="Open menu">
              <i className="fa-solid fa-bars" />
            </button>
            <Link className="btn btn-primary btn-sm btn-quote" to="/contact">
              <i className="fa-solid fa-wand-magic-sparkles" aria-hidden="true" />
              <span className="btn-text">Get a Quote</span>
            </Link>
          </div>
        </div>
      </header>

      <div className={`mobile-drawer ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
        <div className="panel" onClick={(e) => e.stopPropagation()}>
          <div className="drawer-top">
            <div className="brand" style={{ minWidth: "auto" }}>
              <span className="brand-mark"><i className="fa-solid fa-bolt" /></span>
              <span className="brand-name">
                <strong>{company.name}</strong>
                <span>Menu</span>
              </span>
            </div>
            <button className="btn btn-ghost btn-sm" onClick={() => setOpen(false)} aria-label="Close menu">
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <div className="drawer-links">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to}>{item.label}</NavLink>
            ))}
            <NavLink to="/coming-soon">Shop (Coming Soon)</NavLink>
          </div>
        </div>
      </div>
    </>
  );
}

function Footer() {
  // Function to open Gmail compose in new tab with the correct email address
  const handleGmailClick = (e) => {
    e.preventDefault();
    window.open(
      "https://mail.google.com/mail/?view=cm&fs=1&to=rubinanaz787@gmail.com",
      "_blank",
      "noopener,noreferrer"
    );
  };

  // Social media links -- customize these
  const socialLinks = [
    {
      icon: "facebook-f",
      href: "https://www.facebook.com/karafixelectric",        // Replace with your real FB page
      label: "Facebook"
    },
    {
      icon: "x-twitter",
      href: "https://twitter.com/karafixelectric",              // Replace with your real Twitter/X handle
      label: "Twitter"
    },
    {
      icon: "instagram",
      href: "https://www.instagram.com/karafixelectric",        // Replace with your real Instagram
      label: "Instagram"
    },
    {
      icon: "linkedin-in",
      href: "https://www.linkedin.com/company/karafixelectric", // Replace with your real LinkedIn page
      label: "LinkedIn"
    }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ minWidth: "auto" }}>
              <span className="brand-mark"><i className="fa-solid fa-bolt" /></span>
              <span className="brand-name">
                <strong>{company.name}</strong>
                <span>Safe & Reliable Repairs</span>
              </span>
            </div>
            <p style={{ marginTop: 12 }}>
              eRepair-inspired dark UI built with React + Vite and ready for future Firebase integration.
            </p>
            <div className="socials">
              {socialLinks.map(({ icon, href, label }) => (
                <a
                  key={icon}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                >
                  <i className={`fa-brands fa-${icon}`} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3>Company</h3>
            <div className="footer-links">
              {navItems.slice(1, 6).map((item) => (
                <NavLink key={item.to} to={item.to}>{item.label}</NavLink>
              ))}
            </div>
          </div>

          <div>
            <h3>Services</h3>
            <div className="footer-links">
              {services.map((service) => (
                <Link key={service.id} to={`/services/${service.id}`}>{service.title}</Link>
              ))}
            </div>
          </div>

          <div>
            <h3>Contact</h3>
            <div className="footer-links">
              <p><i className="fa-solid fa-location-dot" /> {company.address}</p>
              <p><i className="fa-solid fa-phone" /> {company.phone}</p>
              <p>
                <i className="fa-solid fa-envelope" />{" "}
                <a
                  href="mailto:rubinanaz787@gmail.com"
                  style={{ color: "inherit", textDecoration: "none" }}
                  aria-label="Email rubinanaz787@gmail.com"
                  onClick={handleGmailClick}
                >
                  rubinanaz787@gmail.com
                </a>
              </p>
            </div>
            <div style={{ marginTop: 12 }}>
              <Link className="btn btn-primary btn-sm" to="/contact">
                <i className="fa-solid fa-wand-magic-sparkles" />
                Get a Free Quote
              </Link>
            </div>
          </div>
        </div>

        <div className="subfooter">
          <div>Copyright © 2026 {company.name}. All Rights Reserved.</div>
          <div className="links">
            <NavLink to="/faq">Support</NavLink>
            <NavLink to="/coming-soon">Terms</NavLink>
            <NavLink to="/coming-soon">Privacy</NavLink>
          </div>
        </div>
      </div>
    </footer>
  );
}

function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 500);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <button
      className={`to-top btn btn-primary btn-sm ${visible ? "show" : ""}`}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label="Back to top"
    >
      <i className="fa-solid fa-arrow-up" />
    </button>
  );
}

export default function Layout({ children }) {
  return (
    <>
      <TopBar />
      <Header />
      <main>{children}</main>
      <Footer />
      <BackToTop />
    </>
  );
}
