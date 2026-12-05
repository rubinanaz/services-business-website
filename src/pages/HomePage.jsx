import { blogPosts } from "../data/siteData";
import { AboutPreview, BlogPreview, ContactCTA, Hero, PartnersStrip, PricingSection, ProjectsSection, ServicesGrid, StatsCTA, TestimonialSlider } from "../components/Sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesGrid limit={3} />
      <TestimonialSlider />
      <PartnersStrip />
      <StatsCTA />
      <ProjectsSection withFilter limit={6} />
      <PricingSection />
      <BlogPreview posts={blogPosts} />
      <ContactCTA />
    </>
  );
}
