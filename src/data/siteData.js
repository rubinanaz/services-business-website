export const company = {
  name: "KaraFix Electric",
  shortName: "KaraFix",
  type: "Electric Repair Services",
  tagline: "Bright Solutions for Every Problem",
  city: "Multan",
  phone: "+92 3136241575",
  email: "rubinanaz787@gmail.com",
  address: "Block D, Mumtazabad, Multan"
};

export const navItems = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Projects", to: "/projects" },
  { label: "Team", to: "/team" },
  { label: "Testimonials", to: "/testimonials" },
  { label: "Pricing", to: "/pricing" },
  { label: "FAQ", to: "/faq" },
  { label: "Blog", to: "/blog" },
  { label: "Contact", to: "/contact" }
];

export const heroSlides = [
  {
    badge: "Service Company",
    title: "Fast Electric Repair for Every Need",
    text: "Affordable, safe, and reliable electrical repairs for homes and businesses.",
    image: "https://picsum.photos/seed/react-hero-1/1800/980"
  },
  {
    badge: "Safety First",
    title: "Certified Technicians & Guaranteed Repairs",
    text: "Expert diagnosis, clean workmanship, and practical long-term solutions.",
    image: "https://picsum.photos/seed/react-hero-2/1800/980"
  },
  {
    badge: "Expert Service",
    title: "Lighting, Fans, Panels, and Maintenance",
    text: "From installations to urgent repairs, we keep your space powered safely.",
    image: "https://picsum.photos/seed/react-hero-3/1800/980"
  }
];

export const trustBadges = [
  { icon: "fa-solid fa-tag", title: "Affordable Price", text: "Transparent quotes with no hidden costs." },
  { icon: "fa-solid fa-badge-check", title: "100% Guarantee", text: "Quality workmanship backed by support." },
  { icon: "fa-solid fa-headset", title: "24/7 Service", text: "Emergency assistance whenever needed." }
];

export const stats = [
  { label: "Years of Experience", value: 28 },
  { label: "Expert Team", value: 42 },
  { label: "Projects Completed", value: 1200 },
  { label: "Happy Customers", value: 980 }
];

export const services = [
  {
    id: "electric-panel",
    icon: "fa-solid fa-plug-circle-bolt",
    title: "Electric Panel Repair",
    short: "Breakers, wiring faults, and stable power distribution repairs.",
    image: "https://picsum.photos/seed/service-panel/1200/700",
    content: [
      "We inspect breakers, connections, and safety devices to find the real cause of instability.",
      "Our repairs focus on safe execution, stable power delivery, and clear recommendations for future prevention."
    ],
    features: [
      "Breaker troubleshooting",
      "Connection checks",
      "Grounding verification",
      "Safety-first repair process"
    ]
  },
  {
    id: "short-circuit",
    icon: "fa-solid fa-bolt",
    title: "Short Circuit Repair",
    short: "Safe diagnosis for tripping, sparks, and sudden outages.",
    image: "https://picsum.photos/seed/service-short/1200/700",
    content: [
      "Short circuits can damage equipment and create serious hazards if ignored.",
      "We isolate the fault, repair affected components, and test the system before handover."
    ],
    features: [
      "Emergency diagnosis",
      "Fault isolation",
      "Repair and testing",
      "Prevention advice"
    ]
  },
  {
    id: "commercial",
    icon: "fa-solid fa-building",
    title: "Commercial Services",
    short: "Repairs and maintenance for offices, shops, and workplaces.",
    image: "https://picsum.photos/seed/service-commercial/1200/700",
    content: [
      "Commercial issues affect operations and team productivity, so response time matters.",
      "We provide dependable scheduled maintenance and responsive repair support for business spaces."
    ],
    features: [
      "Office and retail repairs",
      "Scheduled maintenance",
      "Minimal downtime planning",
      "Professional reporting"
    ]
  },
  {
    id: "ceiling-fan",
    icon: "fa-solid fa-fan",
    title: "Installing a Ceiling Fan",
    short: "Safe wiring, secure mounting, and balanced performance setup.",
    image: "https://picsum.photos/seed/service-fan/1200/700",
    content: [
      "A proper fan installation improves comfort and prevents future electrical or mechanical issues.",
      "We ensure safe connections, secure brackets, and smooth operation after installation."
    ],
    features: [
      "Safe wiring",
      "Balanced installation",
      "Control checks",
      "Performance testing"
    ]
  },
  {
    id: "lighting",
    icon: "fa-solid fa-lightbulb",
    title: "Lighting & Fixtures",
    short: "Safe installation and upgrades for indoor and outdoor lighting.",
    image: "https://picsum.photos/seed/service-lighting/1200/700",
    content: [
      "We install lighting solutions that improve visibility, safety, and design impact.",
      "From simple replacements to statement fixtures, we handle wiring and finishing cleanly."
    ],
    features: [
      "Fixture installation",
      "Switch compatibility",
      "Wiring inspection",
      "Upgrade recommendations"
    ]
  },
  {
    id: "maintenance",
    icon: "fa-solid fa-screwdriver-wrench",
    title: "Maintenance Service",
    short: "Preventive inspections to reduce electrical failures.",
    image: "https://picsum.photos/seed/service-maintenance/1200/700",
    content: [
      "Preventive maintenance helps avoid sudden breakdowns and expensive emergency repairs.",
      "We inspect critical points, note risks early, and suggest practical next steps."
    ],
    features: [
      "Routine inspections",
      "Risk identification",
      "Wiring review",
      "Maintenance planning"
    ]
  }
];

export const testimonials = [
  {
    name: "Ahmed R.",
    role: "Homeowner, Multan",
    rating: 5,
    quote: "Fast response and clean work. Our panel issue was fixed the same day.",
    image: "https://picsum.photos/seed/testi-react-1/300/300"
  },
  {
    name: "Sara K.",
    role: "Office Manager",
    rating: 5,
    quote: "Professional team with a fair quote and very smooth repair process.",
    image: "https://picsum.photos/seed/testi-react-2/300/300"
  },
  {
    name: "Hassan M.",
    role: "Shop Owner",
    rating: 4,
    quote: "The lighting and fixture installation looks premium and works perfectly.",
    image: "https://picsum.photos/seed/testi-react-3/300/300"
  },
  {
    name: "Fatima S.",
    role: "Property Manager",
    rating: 5,
    quote: "Their maintenance plan saved us from future issues. Highly recommended.",
    image: "https://picsum.photos/seed/testi-react-4/300/300"
  }
];

export const partners = ["VoltPro", "SafeWire", "BrightLite", "MaxPower", "SwitchHub"];

export const projects = [
  { id: "p1", category: "electrical", tag: "Panel Repair", title: "Switchboard Stabilization", text: "Reliable power distribution after fault diagnosis.", image: "https://picsum.photos/seed/project-react-1/900/650" },
  { id: "p2", category: "electrical", tag: "Short Circuit", title: "Emergency Outage Fix", text: "Safe handling for tripping and sparking issues.", image: "https://picsum.photos/seed/project-react-2/900/650" },
  { id: "p3", category: "lighting", tag: "Lighting", title: "Ceiling Fan Installation", text: "Balanced airflow and clean wiring setup.", image: "https://picsum.photos/seed/project-react-3/900/650" },
  { id: "p4", category: "maintenance", tag: "Maintenance", title: "Preventive Maintenance Plan", text: "Reducing downtime through inspections.", image: "https://picsum.photos/seed/project-react-4/900/650" },
  { id: "p5", category: "lighting", tag: "Fixtures", title: "Lighting Upgrade", text: "Safer and brighter fixture replacement.", image: "https://picsum.photos/seed/project-react-5/900/650" },
  { id: "p6", category: "electrical", tag: "Commercial", title: "Office Electrical Maintenance", text: "Efficient service to keep teams productive.", image: "https://picsum.photos/seed/project-react-6/900/650" }
];

export const plans = [
  { name: "Basic", price: "Rs 1,000", duration: "/ visit", features: ["Initial diagnosis", "Basic repair checks", "Clear recommendations", "Standard warranty"] },
  { name: "Regular", price: "Rs 2,000", duration: "/ project", popular: true, features: ["Comprehensive repair", "Panel or wiring support", "Priority booking", "Extended warranty", "Selected installation support"] },
  { name: "Premium", price: "Rs 3,500", duration: "/ plan", features: ["Advanced diagnostics", "Commercial maintenance", "Fixture upgrades", "Detailed reporting", "Best-in-class warranty"] }
];

export const team = [
  { id: "adeel-khan", name: "Adeel Khan", role: "Lead Electrician", bio: "Leads complex panel, wiring, and troubleshooting projects.", skills: ["Panel repair", "Safety audits", "Wiring diagnosis"], image: "https://picsum.photos/seed/team-react-1/900/520" },
  { id: "mehwish-ali", name: "Mehwish Ali", role: "Electrical Engineer", bio: "Focuses on reliable solutions for residential and commercial systems.", skills: ["System design", "Compliance", "Project planning"], image: "https://picsum.photos/seed/team-react-2/900/520" },
  { id: "umar-qureshi", name: "Umar Qureshi", role: "Maintenance Specialist", bio: "Handles preventive inspections and recurring issue prevention.", skills: ["Maintenance", "Testing", "Fault prevention"], image: "https://picsum.photos/seed/team-react-3/900/520" },
  { id: "sana-yousaf", name: "Sana Yousaf", role: "Customer Care Lead", bio: "Coordinates scheduling and customer updates from quote to completion.", skills: ["Scheduling", "Support", "Coordination"], image: "https://picsum.photos/seed/team-react-4/900/520" }
];

export const faqs = [
  ["Do you offer emergency repair services?", "Yes, we provide responsive support for urgent electrical issues."],
  ["How do I request a quote?", "Use the contact form or call us directly for a fast estimate."],
  ["Do you handle commercial jobs?", "Yes, we service offices, retail shops, and workplace facilities."],
  ["Can you install new lighting fixtures?", "Yes, we install and replace a wide range of fixtures safely."],
  ["Do you repair circuit breaker problems?", "Yes, panel and breaker troubleshooting is one of our main services."],
  ["Is preventive maintenance available?", "Yes, we offer inspection-based maintenance to reduce future faults."],
  ["Are your technicians certified?", "Our service approach follows safe and professional work standards."],
  ["Do you provide upfront pricing?", "Yes, we focus on transparent pricing and clear recommendations."],
  ["Can I book a same-day visit?", "Depending on availability and urgency, same-day service may be possible."],
  ["Do you work in homes and businesses?", "Yes, our team handles both residential and commercial spaces."]
];

export const blogPosts = [
  {
    id: "blog-1",
    title: "How to Prevent Electrical Short Circuits",
    date: "12 Apr 2026",
    author: "Admin",
    excerpt: "Simple habits and safety checks that reduce outage risk.",
    image: "https://picsum.photos/seed/blog-react-1/900/520",
    tags: ["Safety", "Repair", "Short Circuit"],
    body: [
      "Short circuits often start with worn wiring, loose connections, or overloaded points. Regular checks help catch these issues early.",
      "If you notice trips, sparks, or unusual smells, avoid delay. A professional inspection can prevent larger and more expensive damage."
    ]
  },
  {
    id: "blog-2",
    title: "Ceiling Fan Installation: What You Need",
    date: "26 Mar 2026",
    author: "Admin",
    excerpt: "A quick guide to safe mounting and proper wiring.",
    image: "https://picsum.photos/seed/blog-react-2/900/520",
    tags: ["Installation", "Fan", "Home"],
    body: [
      "A ceiling fan should be mounted securely and balanced correctly to avoid noise and long-term performance issues.",
      "Proper wiring and control compatibility are just as important as the mechanical installation."
    ]
  },
  {
    id: "blog-3",
    title: "Panel Repair vs Replacement",
    date: "05 Feb 2026",
    author: "Admin",
    excerpt: "How experts decide whether a panel needs repair or a full upgrade.",
    image: "https://picsum.photos/seed/blog-react-3/900/520",
    tags: ["Panel", "Repair", "Upgrade"],
    body: [
      "Some panel problems can be repaired safely, while others signal deeper wear or capacity limitations.",
      "A proper assessment looks at system load, safety risks, and long-term reliability before recommending the best option."
    ]
  }
];

export const comparisonRows = [
  ["Initial diagnosis", "Yes", "Yes", "Yes"],
  ["Priority support", "-", "Yes", "Yes"],
  ["Commercial maintenance", "-", "-", "Yes"],
  ["Extended warranty", "-", "Yes", "Yes"],
  ["Detailed report", "-", "-", "Yes"]
];
