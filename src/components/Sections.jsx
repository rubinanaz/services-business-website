import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();

import { Link, NavLink } from "react-router-dom";
import { company, faqs, partners, plans, projects, services, stats, testimonials, trustBadges } from "../data/siteData";
import { useEffect, useMemo, useState } from "react";

export function PageHeader({ title, crumbs = [] }) {
  return (
    <section className="page-title">
      <div className="container">
        <div className="crumbs">
          
          <NavLink to="/">Home</NavLink>
          {crumbs.map((crumb, i) => (
            <span key={`${crumb.label}-${i}`}>
              <span style={{ color: "rgba(255,255,255,.35)", margin: "0 10px" }}>/</span>
              {crumb.to ? <NavLink to={crumb.to}>{crumb.label}</NavLink> : crumb.label}
            </span>
          ))}
        </div>
        <h1 className="detail-title">{title}</h1>
      </div>
    </section>
  );
}

export function Hero() {
  const slides = useMemo(() => [
    { badge: "Service Company", title: "Fast Electric Repair for Every Need", text: "Affordable, safe, and reliable electrical repairs for every space.", image: "https://picsum.photos/seed/react-h1/1800/980" },
    { badge: "Safety First", title: "Certified Technicians & Guaranteed Repairs", text: "Expert diagnosis with clean work and practical next steps.", image: "https://picsum.photos/seed/react-h2/1800/980" },
    { badge: "Expert Service", title: "Lighting, Fans, Panels, and Maintenance", text: "Professional service designed to convert visitors into booked customers.", image: "https://picsum.photos/seed/react-h3/1800/980" }
  ], []);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="hero">
      <div className="container">
        <div className="hero-wrap">
          {slides.map((slide, idx) => (
            <div key={slide.title} className={`hero-slide js-hero-slide ${idx === index ? "active" : ""}`}>
              <div className="bg" style={{ backgroundImage: `url('${slide.image}')` }} />
              <div className="overlay" />
              <div className="content">
                <div>
                  <span className="hero-badge"><i className="fa-solid fa-screwdriver-wrench" /> {slide.badge}</span>
                  <h1 className="hero-title" style={{ fontFamily: "Poppins, Inter, sans-serif" }}>{slide.title}</h1>
                  <p className="hero-sub">{slide.text}</p>
                  <div className="hero-actions">
                    <Link className="btn btn-outline" to="/services"><i className="fa-solid fa-arrow-right" /> Learn More</Link>
                    <Link className="btn btn-primary" to="/contact"><i className="fa-solid fa-phone-volume" /> Get a Quote</Link>
                  </div>
                </div>
                <aside className="hero-media">
                  <div className="card">
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10 }}>
                      <strong style={{ fontSize: 16 }}>Quick Response</strong>
                      <span className="tag"><i className="fa-solid fa-bolt" /> 24/7</span>
                    </div>
                    <p style={{ margin: "10px 0 0", color: "var(--muted)", fontSize: 14 }}>
                      Call us now and we will schedule a visit.
                    </p>
                    <div className="row">
                      <a className="btn btn-ghost btn-xs" href={`tel:${company.phone}`}><i className="fa-solid fa-phone" /> Call</a>
                      <Link className="btn btn-ghost btn-xs" to="/contact"><i className="fa-solid fa-calendar-days" /> Book</Link>
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          ))}
        </div>

        <div className="trust-row">
          {trustBadges.map((item) => (
            <div className="trust" key={item.title}>
              <div className="icon"><i className={item.icon} /></div>
              <div>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutPreview() {
  return (
    <section className="section-sm">
      <div className="container">
        <div className="grid-2">
          <div className="about-media">
            <div className="stack-img">
              <div className="about-img"><div className="bg" style={{ backgroundImage: "url('https://picsum.photos/seed/react-about-1/1200/700')" }} /></div>
              <div className="about-img"><div className="bg" style={{ backgroundImage: "url('https://picsum.photos/seed/react-about-2/1200/700')" }} /></div>
            </div>
            <div className="cert-badge">
              <strong>Certified Since 1997</strong>
              <span>Reliable, insured repairs</span>
            </div>
          </div>
          <div>
            <div className="sec-head" style={{ marginBottom: 14 }}>
              <div>
                <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>About {company.name}</h2>
                <p>Professional solutions for safe homes and businesses.</p>
              </div>
            </div>
            <p className="muted" style={{ margin: "0 0 16px" }}>{company.tagline}</p>
            <p style={{ color: "var(--muted)", margin: "0 0 16px" }}>
              We diagnose accurately, fix safely, and explain the next steps clearly so customers can make informed decisions.
            </p>
            <p style={{ color: "var(--muted)", margin: 0 }}>
              Whether you need panel repairs, short circuit fixes, lighting installation, or routine maintenance, we provide reliable service with guaranteed results.
            </p>
            <div style={{ marginTop: 18 }}>
              <Link className="btn btn-primary" to="/about"><i className="fa-solid fa-circle-info" /> About Us More</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ServicesGrid({ limit, title = "Our Top Services", subtitle = "Choose the service you need and get a quick estimate." }) {
  const list = typeof limit === "number" ? services.slice(0, limit) : services;
  return (
    <section className="section">
      <div className="container">
        <div className="sec-head">
          <div>
            <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>{title}</h2>
            <p>{subtitle}</p>
          </div>
          <Link className="link" to="/services"><i className="fa-solid fa-arrow-right" /> View All</Link>
        </div>
        <div className="grid-3">
          {list.map((service) => (
            <div className="card-soft" key={service.id}>
              <i className={service.icon} style={{ color: "var(--accent)", fontSize: 26 }} />
              <div className="card-title" style={{ fontFamily: "Poppins, Inter, sans-serif" }}>{service.title}</div>
              <div className="card-desc">{service.short}</div>
              <div style={{ marginTop: 14 }}>
                <Link className="btn btn-ghost btn-sm" to={`/services/${service.id}`}><i className="fa-solid fa-arrow-right" /> Learn More</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const timer = setInterval(() => setIndex((current) => (current + 1) % testimonials.length), 4200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="section-sm">
      <div className="container">
        <div className="sec-head">
          <div>
            <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>What Customers Say</h2>
            <p>Real feedback from people we helped.</p>
          </div>
          <Link className="link" to="/testimonials"><i className="fa-solid fa-arrow-right" /> More Reviews</Link>
        </div>
        <div className="testimonial-wrap">
          {testimonials.map((item, idx) => (
            <div key={item.name} className={`testimonial js-testimonial ${idx === index ? "active" : ""}`}>
              <div className="avatar"><img loading="lazy" src={item.image} alt={item.name} /></div>
              <div>
                <div className="stars">{"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}</div>
                <p className="quote">"{item.quote}"</p>
                <div className="tmeta">{item.name}<span>{item.role}</span></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PartnersStrip() {
  return (
    <section className="section-sm" style={{ paddingTop: 0 }}>
      <div className="container">
        <div className="sec-head" style={{ marginBottom: 14 }}>
          <div>
            <h2 style={{ fontFamily: "Poppins, Inter, sans-serif", fontSize: 22 }}>Our Partners</h2>
            <p>Trusted by brands and businesses.</p>
          </div>
        </div>
        <div className="partners-strip">
          {partners.map((partner) => <div className="partner-logo" key={partner}>{partner}</div>)}
        </div>
      </div>
    </section>
  );
}

export function StatsCTA() {
  return (
    <section className="section-sm">
      <div className="container">
        <div className="cta-hero">
          <div className="bg" style={{ backgroundImage: "url('https://picsum.photos/seed/react-cta-1/2000/900')" }} />
          <div className="overlay" />
          <div className="content">
            <div className="grid-2" style={{ gap: 28, alignItems: "start" }}>
              <div>
                <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Need Reliable Repair Today?</h2>
                <p>Get a free estimate and let our experts handle the job with safe practices and guaranteed quality.</p>
                <div className="hero-actions" style={{ marginTop: 18 }}>
                  <Link className="btn btn-outline" to="/projects"><i className="fa-solid fa-compass" /> Discover More</Link>
                  <Link className="btn btn-primary" to="/contact"><i className="fa-solid fa-file-signature" /> Free Estimate</Link>
                </div>
              </div>
              <div>
                <div className="stats">
                  {stats.map((item) => (
                    <div className="stat" key={item.label}>
                      <div className="num">{item.value}</div>
                      <div className="lbl">{item.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection({ withFilter = true, limit }) {
  const [filter, setFilter] = useState("all");
  const visible = projects.filter((item) => filter === "all" || item.category === filter).slice(0, limit || projects.length);

  return (
    <section className="section">
      <div className="container">
        <div className="sec-head">
          <div>
            <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Project Gallery</h2>
            <p>Explore our latest electrical repair & installation work.</p>
          </div>
          <Link className="link" to="/projects"><i className="fa-solid fa-arrow-right" /> All Gallery</Link>
        </div>

        {withFilter && (
          <div className="filters">
            {["all", "electrical", "lighting", "maintenance"].map((item) => (
              <button key={item} className={`chip ${filter === item ? "active" : ""}`} onClick={() => setFilter(item)} type="button">
                {item === "all" ? "All" : item[0].toUpperCase() + item.slice(1)}
              </button>
            ))}
          </div>
        )}

        <div className="grid-3">
          {visible.map((project) => (
            <Link className="hover-card" key={project.id} to={`/projects/${project.id}`}>
              <span className="img" style={{ backgroundImage: `url('${project.image}')` }} />
              <span className="shade" />
              <span className="info">
                <span className="tag">{project.tag}</span>
                <h3>{project.title}</h3>
                <p>{project.text}</p>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function PricingSection() {
  return (
    <section className="section-sm">
      <div className="container">
        <div className="sec-head">
          <div>
            <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Pricing Plans</h2>
            <p>Choose the plan that fits your repair needs.</p>
          </div>
          <Link className="link" to="/pricing"><i className="fa-solid fa-arrow-right" /> Full Details</Link>
        </div>

        <div className="grid-3">
          {plans.map((plan) => (
            <div className={`plan ${plan.popular ? "popular" : ""}`} key={plan.name}>
              {plan.popular && <div className="badge">Popular</div>}
              <div style={{ fontWeight: 900, fontSize: 16, fontFamily: "Poppins, Inter, sans-serif" }}>{plan.name}</div>
              <div className="price"><strong>{plan.price}</strong><span>{plan.duration}</span></div>
              <ul>
                {plan.features.map((feature) => <li key={feature}>{feature}</li>)}
              </ul>
              <div style={{ marginTop: 16 }}>
                <Link className={`btn ${plan.popular ? "btn-primary" : "btn-ghost"} btn-sm`} to="/contact">
                  <i className="fa-solid fa-wand-magic-sparkles" /> Get Started
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function BlogPreview({ posts }) {
  return (
    <section className="section">
      <div className="container">
        <div className="sec-head">
          <div>
            <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Latest Blog</h2>
            <p>Tips and updates from our repair experts.</p>
          </div>
          <Link className="link" to="/blog"><i className="fa-solid fa-arrow-right" /> Blog Grid</Link>
        </div>
        <div className="blog-grid">
          {posts.map((post) => (
            <article className="post-card" key={post.id}>
              <div className="thumb" style={{ backgroundImage: `url('${post.image}')` }} />
              <div className="pad">
                <div className="date-badge"><i className="fa-regular fa-calendar" /> {post.date}</div>
                <h3 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>{post.title}</h3>
                <p>{post.excerpt}</p>
                <Link className="btn btn-ghost btn-sm" style={{ marginTop: 14 }} to={`/blog/${post.id}`}>
                  <i className="fa-solid fa-arrow-right" /> Learn More
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

// --- CONTACT FORM SECTION WITH FIRESTORE INTEGRATION ---
export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setSuccess("");
    setError("");
    setLoading(true);

    try {
      await addDoc(collection(db, "contacts"), {
        name,
        email,
        subject,
        message,
        submittedAt: new Date()
      });
      setSuccess("Message sent successfully!");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err) {
      setError("Failed to send message; please try again.");
    }
    setLoading(false);
  }

  return (
    <section className="section-sm" id="contact">
      <div className="container">
        <div className="sec-head">
          <div>
            <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Contact Us</h2>
            <p>Fill out the form and our team will get back to you promptly!</p>
          </div>
        </div>
        <form className="contact-form" onSubmit={handleSubmit} style={{maxWidth: 560, margin: "0 auto"}}>
          <div className="form-row">
            <input
              type="text"
              placeholder="Your Name"
              value={name}
              onChange={e => setName(e.target.value)}
              required
              disabled={loading}
              autoComplete="name"
            />
          </div>
          <div className="form-row">
            <input
              type="email"
              placeholder="Your Email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              disabled={loading}
              autoComplete="email"
            />
          </div>
          <div className="form-row">
            <input
              type="text"
              placeholder="Subject"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          <div className="form-row">
            <textarea
              placeholder="Message"
              rows={5}
              value={message}
              onChange={e => setMessage(e.target.value)}
              required
              disabled={loading}
              style={{resize:"vertical"}}
            />
          </div>
          <div className="form-row">
            <button className="btn btn-primary" type="submit" disabled={loading}>
              {loading ? "Sending..." : "Send Message"}
            </button>
          </div>
          {success && (
            <div className="alert success" style={{ marginTop: 12, textAlign: "center" }}>
              <i className="fa-solid fa-check-circle" /> {success}
            </div>
          )}
          {error && (
            <div className="alert error" style={{ marginTop: 12, textAlign: "center" }}>
              <i className="fa-solid fa-triangle-exclamation" /> {error}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}

export function ContactCTA() {
  return (
    <section className="section-sm">
      <div className="container">
        <div className="cta-hero">
          <div className="bg" style={{ backgroundImage: "url('https://picsum.photos/seed/react-cta-2/2000/900')" }} />
          <div className="overlay" />
          <div className="content">
            <div className="grid-2" style={{ gap: 22, alignItems: "center" }}>
              <div>
                <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Save Money With Specials</h2>
                <p>Get a limited-time discount on diagnostics. Call now or book a visit today.</p>
                <div className="hero-actions" style={{ marginTop: 18 }}>
                  <Link className="btn btn-primary" to="/contact"><i className="fa-solid fa-calendar-days" /> Get Appointment</Link>
                  <a className="btn btn-ghost" href={`tel:${company.phone}`}><i className="fa-solid fa-phone" /> {company.phone}</a>
                </div>
              </div>
              <div className="card-soft">
                <strong style={{ fontFamily: "Poppins, Inter, sans-serif", fontSize: 18 }}>Discount Offer</strong>
                <p style={{ margin: "10px 0 0", color: "var(--muted)", fontSize: 14 }}>
                  Use code: <span style={{ color: "rgba(255,255,255,.95)", fontWeight: 900 }}>E-REPAIR10</span>
                </p>
                <div style={{ marginTop: 14 }}>
                  <Link className="btn btn-outline btn-sm" to="/contact"><i className="fa-solid fa-wand-magic-sparkles" /> Claim Offer</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FAQList() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq-list">
      {faqs.map(([question, answer], index) => (
        <div className={`faq-item ${open === index ? "open" : ""}`} key={question}>
          <button className="faq-question" onClick={() => setOpen(open === index ? -1 : index)} type="button">
            {question}
            <span>{open === index ? "−" : "+"}</span>
          </button>
          <div className="faq-answer">{answer}</div>
        </div>
      ))}
    </div>
  );
}
