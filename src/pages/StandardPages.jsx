import { Link, useParams } from "react-router-dom";
import { useState } from "react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { blogPosts, company, comparisonRows, plans, projects, services, stats, team, testimonials } from "../data/siteData";
import { BlogPreview, ContactCTA, FAQList, PageHeader, PricingSection, ProjectsSection, ServicesGrid } from "../components/Sections";
import { db, hasFirebaseConfig, trackEvent } from "../lib/firebase";

export function AboutPage() {
  return (
    <>
      <PageHeader title="About Us" crumbs={[{ label: "About Us" }]} />
      <section className="section-sm">
        <div className="container">
          <div className="layout">
            <div className="detail-card">
              <h2 style={{ fontFamily: "Poppins, Inter, sans-serif", marginTop: 0 }}>Our Story & Vision</h2>
              <p className="card-desc">{company.name} helps customers solve electrical problems safely and with confidence.</p>
              <div className="divider" />
              <h3 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Mission</h3>
              <p className="card-desc">Deliver safe, transparent, and high-quality repair service for every customer.</p>
              <h3 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Vision</h3>
              <p className="card-desc">Become the most trusted electrical service brand in the city.</p>
              <div className="stats" style={{ marginTop: 18 }}>
                {stats.map((item) => (
                  <div className="stat" key={item.label}>
                    <div className="num">{item.value}</div>
                    <div className="lbl">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <aside className="sidebar">
              <div className="sidebar-widget">
                <h3>Certified Since 1997</h3>
                <p style={{ color: "var(--muted)", fontSize: 14 }}>Safe work, reliable repairs, and service that keeps customers returning.</p>
                <Link className="btn btn-primary btn-sm" to="/contact"><i className="fa-solid fa-calendar-days" /> Get Appointment</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="sec-head">
            <div>
              <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Team Preview</h2>
              <p>Meet the experts behind every successful repair.</p>
            </div>
            <Link className="link" to="/team"><i className="fa-solid fa-arrow-right" /> View Team</Link>
          </div>
          <div className="team-grid">
            {team.slice(0, 3).map((person) => (
              <article className="team-card" key={person.id}>
                <div className="head" style={{ backgroundImage: `url('${person.image}')` }} />
                <div className="pad">
                  <h3 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>{person.name}</h3>
                  <div className="role">{person.role}</div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}

export function ServicesPage() {
  return (
    <>
      <PageHeader title="Services" crumbs={[{ label: "Services" }]} />
      <ServicesGrid title="What We Fix" subtitle="Click any service to view full details and booking options." />
      <ContactCTA />
    </>
  );
}

export function ServiceDetailsPage() {
  const { serviceId } = useParams();
  const service = services.find((item) => item.id === serviceId) || services[0];

  return (
    <>
      <PageHeader title={service.title} crumbs={[{ label: "Services", to: "/services" }, { label: service.title }]} />
      <section className="section-sm">
        <div className="container">
          <div className="detail-grid">
            <div className="detail-card">
              <div style={{ borderRadius: 18, overflow: "hidden", border: "1px solid rgba(255,255,255,.1)" }}>
                <div style={{ height: 280, backgroundImage: `url('${service.image}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
              </div>
              <div className="divider" />
              <h2 style={{ fontFamily: "Poppins, Inter, sans-serif", marginTop: 0 }}>{service.title}</h2>
              {service.content.map((para) => <p className="card-desc" key={para}>{para}</p>)}
              <div className="divider" />
              <h3 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>What’s Included</h3>
              <ul className="card-desc" style={{ paddingLeft: 18 }}>
                {service.features.map((feature) => <li key={feature} style={{ margin: "8px 0" }}>{feature}</li>)}
              </ul>
            </div>
            <aside className="sidebar">
              <div className="sidebar-widget">
                <h3>Service List</h3>
                {services.map((item) => (
                  <Link key={item.id} className={item.id === service.id ? "active" : ""} to={`/services/${item.id}`}>{item.title}</Link>
                ))}
              </div>
              <div className="sidebar-widget" style={{ marginTop: 18 }}>
                <h3>Need This Service?</h3>
                <p style={{ color: "var(--muted)", fontSize: 14 }}>Request a fast estimate and schedule a visit.</p>
                <Link className="btn btn-primary btn-sm" to="/contact"><i className="fa-solid fa-phone-volume" /> Request Quote</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export function ProjectsPage() {
  return (
    <>
      <PageHeader title="Projects" crumbs={[{ label: "Projects" }]} />
      <ProjectsSection />
    </>
  );
}

export function ProjectDetailsPage() {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId) || projects[0];
  return (
    <>
      <PageHeader title={project.title} crumbs={[{ label: "Projects", to: "/projects" }, { label: project.title }]} />
      <section className="section-sm">
        <div className="container">
          <div className="detail-grid">
            <div className="detail-card">
              <div style={{ borderRadius: 18, overflow: "hidden", border: "1px solid rgba(255,255,255,.1)" }}>
                <div style={{ height: 300, backgroundImage: `url('${project.image}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
              </div>
              <div className="divider" />
              <span className="tag">{project.tag}</span>
              <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>{project.title}</h2>
              <p className="card-desc">{project.text}</p>
              <p className="card-desc">This project page is ready for Firebase-driven content later, including image galleries and project meta data.</p>
            </div>
            <aside className="sidebar">
              <div className="sidebar-widget">
                <h3>Project Info</h3>
                <p style={{ color: "var(--muted)", fontSize: 14, margin: 0 }}>Category: {project.category}</p>
                <p style={{ color: "var(--muted)", fontSize: 14 }}>Location: {company.city}</p>
                <Link className="btn btn-primary btn-sm" to="/contact"><i className="fa-solid fa-calendar-days" /> Start Similar Project</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export function TeamPage() {
  return (
    <>
      <PageHeader title="Our Team" crumbs={[{ label: "Team" }]} />
      <section className="section-sm">
        <div className="container">
          <div className="team-grid">
            {team.map((person) => (
              <article className="team-card" key={person.id}>
                <div className="head" style={{ backgroundImage: `url('${person.image}')` }} />
                <div className="pad">
                  <h3 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>{person.name}</h3>
                  <div className="role">{person.role}</div>
                  <p className="card-desc">{person.bio}</p>
                  <div style={{ marginTop: 14 }}>
                    <Link className="btn btn-ghost btn-sm" to={`/team/${person.id}`}><i className="fa-solid fa-arrow-right" /> View Profile</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function TeamDetailsPage() {
  const { memberId } = useParams();
  const member = team.find((item) => item.id === memberId) || team[0];

  return (
    <>
      <PageHeader title={member.name} crumbs={[{ label: "Team", to: "/team" }, { label: member.name }]} />
      <section className="section-sm">
        <div className="container">
          <div className="detail-grid">
            <div className="detail-card">
              <div style={{ borderRadius: 18, overflow: "hidden", border: "1px solid rgba(255,255,255,.1)" }}>
                <div style={{ height: 320, backgroundImage: `url('${member.image}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
              </div>
              <div className="divider" />
              <h2 style={{ fontFamily: "Poppins, Inter, sans-serif", marginTop: 0 }}>{member.role}</h2>
              <p className="card-desc">{member.bio}</p>
              <div className="tag-row">
                {member.skills.map((skill) => <span className="pill" key={skill}>{skill}</span>)}
              </div>
            </div>
            <aside className="sidebar">
              <div className="sidebar-widget">
                <h3>Need an Expert?</h3>
                <p style={{ color: "var(--muted)", fontSize: 14 }}>Tell us your issue and we will assign the right specialist.</p>
                <Link className="btn btn-primary btn-sm" to="/contact"><i className="fa-solid fa-phone-volume" /> Contact Team</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export function TestimonialsPage() {
  return (
    <>
      <PageHeader title="Testimonials" crumbs={[{ label: "Testimonials" }]} />
      <section className="section-sm">
        <div className="container">
          <div className="grid-3">
            {testimonials.map((item) => (
              <article className="card" key={item.name}>
                <div className="avatar"><img src={item.image} alt={item.name} /></div>
                <div className="stars" style={{ marginTop: 14 }}>{"★".repeat(item.rating)}{"☆".repeat(5 - item.rating)}</div>
                <p className="quote">{item.quote}</p>
                <div className="tmeta">{item.name}<span>{item.role}</span></div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export function PricingPage() {
  return (
    <>
      <PageHeader title="Pricing" crumbs={[{ label: "Pricing" }]} />
      <PricingSection />
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="detail-card">
            <h2 style={{ fontFamily: "Poppins, Inter, sans-serif", marginTop: 0 }}>Feature Comparison</h2>
            <div className="table-wrap">
              <table>
                <thead>
                  <tr>
                    <th>Feature</th>
                    {plans.map((plan) => <th key={plan.name}>{plan.name}</th>)}
                  </tr>
                </thead>
                <tbody>
                  {comparisonRows.map((row) => (
                    <tr key={row[0]}>
                      <td>{row[0]}</td>
                      <td>{row[1]}</td>
                      <td>{row[2]}</td>
                      <td>{row[3]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export function FAQPage() {
  return (
    <>
      <PageHeader title="Frequently Asked Questions" crumbs={[{ label: "FAQ" }]} />
      <section className="section-sm">
        <div className="container">
          <div className="layout">
            <div><FAQList /></div>
            <aside className="sidebar">
              <div className="sidebar-widget">
                <h3>Still Need Help?</h3>
                <p style={{ color: "var(--muted)", fontSize: 14 }}>Reach out for a quick quote and direct guidance.</p>
                <Link className="btn btn-primary btn-sm" to="/contact"><i className="fa-solid fa-phone-volume" /> Contact Us</Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export function BlogGridPage() {
  return (
    <>
      <PageHeader title="Blog Grid" crumbs={[{ label: "Blog" }]} />
      <BlogPreview posts={blogPosts} />
    </>
  );
}

export function BlogListPage() {
  return (
    <>
      <PageHeader title="Blog List" crumbs={[{ label: "Blog List" }]} />
      <section className="section-sm">
        <div className="container">
          <div className="layout">
            <div className="post-list">
              {blogPosts.map((post) => (
                <article className="post-row" key={post.id}>
                  <div className="thumb" style={{ backgroundImage: `url('${post.image}')` }} />
                  <div>
                    <div className="date-badge"><i className="fa-regular fa-calendar" /> {post.date}</div>
                    <h3 style={{ fontFamily: "Poppins, Inter, sans-serif", marginTop: 12 }}>{post.title}</h3>
                    <p>{post.excerpt}</p>
                    <Link className="btn btn-ghost btn-sm" to={`/blog/${post.id}`}><i className="fa-solid fa-arrow-right" /> Read Article</Link>
                  </div>
                </article>
              ))}
            </div>
            <aside className="sidebar">
              <div className="sidebar-widget">
                <h3>Categories</h3>
                <a href="#">Safety Tips</a>
                <a href="#">Repairs</a>
                <a href="#">Installations</a>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export function BlogDetailsPage() {
  const { postId } = useParams();
  const post = blogPosts.find((item) => item.id === postId) || blogPosts[0];
  const [commentForm, setCommentForm] = useState({
    name: "",
    email: "",
    comment: ""
  });
  const [commentStatus, setCommentStatus] = useState("");
  const [commentSubmitting, setCommentSubmitting] = useState(false);

  const onCommentChange = (event) => {
    const { name, value } = event.target;
    setCommentForm((prev) => ({ ...prev, [name]: value }));
  };

  const onCommentSubmit = async (event) => {
    event.preventDefault();
    if (!commentForm.name || !commentForm.email || !commentForm.comment) {
      setCommentStatus("Please fill all comment fields.");
      return;
    }

    try {
      setCommentSubmitting(true);
      if (hasFirebaseConfig && db) {
        await addDoc(collection(db, "blogComments"), {
          postId: post.id,
          postTitle: post.title,
          ...commentForm,
          createdAt: serverTimestamp()
        });
      }
      trackEvent("blog_comment_submit", { post_id: post.id });
      setCommentStatus("Comment submitted successfully.");
      setCommentForm({ name: "", email: "", comment: "" });
    } catch {
      setCommentStatus("Comment submission failed. Please try again.");
    } finally {
      setCommentSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader title={post.title} crumbs={[{ label: "Blog", to: "/blog" }, { label: post.title }]} />
      <section className="section-sm">
        <div className="container">
          <div className="layout">
            <article className="article">
              <div style={{ borderRadius: 18, overflow: "hidden", border: "1px solid rgba(255,255,255,.1)" }}>
                <div style={{ height: 300, backgroundImage: `url('${post.image}')`, backgroundSize: "cover", backgroundPosition: "center" }} />
              </div>
              <div className="date-badge" style={{ marginTop: 16 }}><i className="fa-regular fa-calendar" /> {post.date}</div>
              <p className="card-desc" style={{ marginTop: 12 }}>By {post.author}</p>
              {post.body.map((para) => <p className="card-desc" key={para}>{para}</p>)}
              <div className="tag-row">{post.tags.map((tag) => <span className="pill" key={tag}>{tag}</span>)}</div>
              <div className="comment-form">
                <h3 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Leave a Comment</h3>
                <form className="form" onSubmit={onCommentSubmit}>
                  <div className="field"><label>Name</label><input name="name" value={commentForm.name} onChange={onCommentChange} placeholder="Your name" /></div>
                  <div className="field"><label>Email</label><input name="email" type="email" value={commentForm.email} onChange={onCommentChange} placeholder="Your email" /></div>
                  <div className="field"><label>Comment</label><textarea name="comment" value={commentForm.comment} onChange={onCommentChange} placeholder="Write your comment" /></div>
                  <button className="btn btn-primary" type="submit" disabled={commentSubmitting}><i className="fa-solid fa-paper-plane" /> {commentSubmitting ? "Submitting..." : "Submit"}</button>
                  {commentStatus ? <p className="help">{commentStatus}</p> : null}
                  {!hasFirebaseConfig ? <p className="help">Firebase config missing in `.env`. Comment form is in UI/mock mode.</p> : null}
                </form>
              </div>
            </article>
            <aside className="sidebar">
              <div className="sidebar-widget">
                <h3>Related Posts</h3>
                {blogPosts.filter((item) => item.id !== post.id).map((item) => (
                  <Link key={item.id} to={`/blog/${item.id}`}>{item.title}</Link>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

export function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    serviceType: "",
    message: ""
  });
  const [status, setStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    if (!form.name || !form.email || !form.phone || !form.serviceType || !form.message) {
      setStatus("Please fill all fields before submit.");
      return;
    }

    try {
      setSubmitting(true);
      if (hasFirebaseConfig && db) {
        await addDoc(collection(db, "quotes"), {
          ...form,
          createdAt: serverTimestamp()
        });
      }
      trackEvent("quote_submit", {
        service_type: form.serviceType
      });
      setStatus("Thank you! Your quote request has been submitted.");
      setForm({
        name: "",
        email: "",
        phone: "",
        serviceType: "",
        message: ""
      });
    } catch (error) {
      setStatus("Submission failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader title="Contact Us" crumbs={[{ label: "Contact" }]} />
      <section className="section-sm">
        <div className="container">
          <div className="info-cards">
            <div className="info-card">
              <div className="row">
                <div className="ico"><i className="fa-solid fa-phone" /></div>
                <h3>Phone Number</h3>
              </div>
              <p>+923136241575</p>
            </div>
            <div className="info-card">
              <div className="row">
                <div className="ico"><i className="fa-solid fa-envelope" /></div>
                <h3>Email Address</h3>
              </div>
              <p>rubinanaz787@gmail.com</p>
            </div>
            <div className="info-card">
              <div className="row">
                <div className="ico"><i className="fa-solid fa-location-dot" /></div>
                <h3>Office Location</h3>
              </div>
              <p>Mumtazabad, Multan</p>
            </div>
          </div>
        </div>
      </section>
      <section className="section-sm" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="layout">
            <div className="detail-card">
              <h2 style={{ fontFamily: "Poppins, Inter, sans-serif", marginTop: 0 }}>Get A Free Quote</h2>
              <form className="form" onSubmit={onSubmit}>
                <div className="grid-2">
                  <div className="field"><label>Name</label><input name="name" value={form.name} onChange={onChange} placeholder="Your name" /></div>
                  <div className="field"><label>Email</label><input name="email" type="email" value={form.email} onChange={onChange} placeholder="Your email" /></div>
                </div>
                <div className="grid-2">
                  <div className="field"><label>Phone</label><input name="phone" value={form.phone} onChange={onChange} placeholder="Your phone" /></div>
                  <div className="field">
                    <label>Service Type</label>
                    <select name="serviceType" value={form.serviceType} onChange={onChange}>
                      <option value="" disabled>Select service</option>
                      {services.map((service) => <option key={service.id} value={service.title}>{service.title}</option>)}
                    </select>
                  </div>
                </div>
                <div className="field"><label>Message</label><textarea name="message" value={form.message} onChange={onChange} placeholder="Tell us about your issue" /></div>
                <button className="btn btn-primary" type="submit" disabled={submitting}><i className="fa-solid fa-paper-plane" /> {submitting ? "Submitting..." : "Submit"}</button>
                {status ? <p className="help">{status}</p> : null}
                {!hasFirebaseConfig ? (
                  <p className="help">Firebase config missing in `.env`. Form currently works in UI/mock mode.</p>
                ) : null}
              </form>
            </div>
            <aside className="sidebar">
              <div className="sidebar-widget">
                <h3>Quick Contact</h3>
                <p style={{ color: "var(--muted)", fontSize: 14 }}>UI is ready. Firebase form submission can be connected later.</p>
                <a className="btn btn-primary btn-sm" href={`tel:+923136241575`}><i className="fa-solid fa-phone" /> Make a Call</a>
              </div>
            </aside>
          </div>
          <div className="map-frame" style={{ marginTop: 18 }}>
            <iframe title="Map" src="https://www.google.com/maps?q=Mumtazabad,+Multan&output=embed" loading="lazy" />
          </div>
        </div>
      </section>
      <ContactCTA />
    </>
  );
}

export function ComingSoonPage() {
  const [email, setEmail] = useState("");
  const [subscribeStatus, setSubscribeStatus] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const onSubscribe = async (event) => {
    event.preventDefault();
    if (!email) {
      setSubscribeStatus("Please enter your email.");
      return;
    }

    try {
      setSubmitting(true);
      if (hasFirebaseConfig && db) {
        await addDoc(collection(db, "subscribers"), {
          email,
          createdAt: serverTimestamp()
        });
      }
      trackEvent("newsletter_subscribe", {});
      setSubscribeStatus("Subscribed successfully.");
      setEmail("");
    } catch {
      setSubscribeStatus("Subscription failed. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHeader title="Coming Soon" crumbs={[{ label: "Coming Soon" }]} />
      <section className="section-sm">
        <div className="container">
          <div className="detail-card" style={{ textAlign: "center" }}>
            <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Shop & Extra Features Coming Soon</h2>
            <p className="card-desc">This React UI is ready for future Firebase data, forms, blog management, and e-commerce style sections.</p>
            <div className="stats" style={{ maxWidth: 760, margin: "24px auto 0" }}>
              <div className="stat"><div className="num">12</div><div className="lbl">Days</div></div>
              <div className="stat"><div className="num">08</div><div className="lbl">Hours</div></div>
              <div className="stat"><div className="num">34</div><div className="lbl">Minutes</div></div>
              <div className="stat"><div className="num">22</div><div className="lbl">Seconds</div></div>
            </div>
            <form className="form" style={{ maxWidth: 480, margin: "18px auto 0" }} onSubmit={onSubscribe}>
              <div className="field">
                <label>Email Subscribe</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Enter your email" />
              </div>
              <button className="btn btn-primary" type="submit" disabled={submitting}>
                <i className="fa-solid fa-paper-plane" /> {submitting ? "Submitting..." : "Subscribe"}
              </button>
              {subscribeStatus ? <p className="help">{subscribeStatus}</p> : null}
              {!hasFirebaseConfig ? <p className="help">Firebase config missing in `.env`. Subscribe form is in UI/mock mode.</p> : null}
            </form>
          </div>
        </div>
      </section>
    </>
  );
}

export function NotFoundPage() {
  return (
    <>
      <PageHeader title="404 Error" crumbs={[{ label: "404" }]} />
      <section className="section-sm">
        <div className="container">
          <div className="detail-card" style={{ textAlign: "center" }}>
            <h2 style={{ fontFamily: "Poppins, Inter, sans-serif" }}>Page Not Found</h2>
            <p className="card-desc">The page you are looking for does not exist or may have moved.</p>
            <div style={{ marginTop: 18 }}>
              <Link className="btn btn-primary" to="/"><i className="fa-solid fa-house" /> Go Home</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
