import { Navigate, Route, Routes, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Layout from "./components/Layout";
import { trackEvent } from "./lib/firebase";
import HomePage from "./pages/HomePage";
import {
  AboutPage,
  BlogDetailsPage,
  BlogGridPage,
  BlogListPage,
  ComingSoonPage,
  ContactPage,
  FAQPage,
  NotFoundPage,
  PricingPage,
  ProjectDetailsPage,
  ProjectsPage,
  ServiceDetailsPage,
  ServicesPage,
  TeamDetailsPage,
  TeamPage,
  TestimonialsPage
} from "./pages/StandardPages";

function RouteAnalytics() {
  const location = useLocation();

  useEffect(() => {
    trackEvent("page_view", {
      page_path: location.pathname
    });
  }, [location.pathname]);

  return null;
}

export default function App() {
  return (
    <Layout>
      <RouteAnalytics />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/services/:serviceId" element={<ServiceDetailsPage />} />
        <Route path="/projects" element={<ProjectsPage />} />
        <Route path="/projects/:projectId" element={<ProjectDetailsPage />} />
        <Route path="/team" element={<TeamPage />} />
        <Route path="/team/:memberId" element={<TeamDetailsPage />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/faq" element={<FAQPage />} />
        <Route path="/blog" element={<BlogGridPage />} />
        <Route path="/blog-list" element={<BlogListPage />} />
        <Route path="/blog/:postId" element={<BlogDetailsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/coming-soon" element={<ComingSoonPage />} />
        <Route path="/404" element={<NotFoundPage />} />
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Layout>
  );
}
