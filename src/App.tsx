import { useState, useCallback, useRef, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeTicker from './components/MarqueeTicker';
import Services from './components/Services';
import Industries from './components/Industries';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import ProcessAndFounder from './components/ProcessAndFounder';
import Pricing from './components/Pricing';
import FaqSection from './components/FaqSection';
import ContactFooter from './components/ContactFooter';
import CaseStudyModal from './components/CaseStudyModal';
import TemplatePreviewModal from './components/TemplatePreviewModal';
import type { ProjectItem } from './data/siteData';

export default function App() {
  const [selectedService, setSelectedService] = useState('');
  const [briefPreset, setBriefPreset] = useState('');
  const [briefPresetVersion, setBriefPresetVersion] = useState(0);
  const [activeCaseStudy, setActiveCaseStudy] = useState<ProjectItem | null>(null);
  const [activeTemplatePreview, setActiveTemplatePreview] = useState<ProjectItem | null>(null);
  const [highlightedIndustry, setHighlightedIndustry] = useState<string | null>(null);
  const highlightTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (highlightTimerRef.current !== null) {
        window.clearTimeout(highlightTimerRef.current);
      }
    };
  }, []);

  const scrollToContact = useCallback(() => {
    const el = document.getElementById('contact');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectIndustry = useCallback((industryId: string) => {
    const industryServiceMap: Record<string, string> = {
      'education-edtech': 'Custom Business Software & ERPs',
      'retail-ecommerce': 'E-Commerce & Digital Marketplaces',
      'healthcare-local': 'Dynamic Website + Admin Panel (Starting ₹4,999/-)',
      'startups-saas': 'Custom Software / AI & SaaS (Custom Quote)',
    };
    const matchedService = industryServiceMap[industryId];
    if (matchedService) {
      setSelectedService(matchedService);
    }

    setHighlightedIndustry(industryId);
    const cardEl = document.getElementById(`industry-${industryId}`);
    if (cardEl) {
      cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      document.getElementById('industries')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (highlightTimerRef.current !== null) {
      window.clearTimeout(highlightTimerRef.current);
    }
    highlightTimerRef.current = window.setTimeout(() => {
      setHighlightedIndustry(null);
    }, 2400);
  }, []);

  const handleSelectServiceForInquiry = useCallback(
    (serviceValue: string) => {
      setSelectedService(serviceValue);
      setActiveCaseStudy(null);
      setActiveTemplatePreview(null);
      window.setTimeout(() => {
        scrollToContact();
      }, 60);
    },
    [scrollToContact],
  );

  const handleApplyEstimate = useCallback(
    (serviceValue: string, briefSummary: string) => {
      setSelectedService(serviceValue);
      setBriefPreset(briefSummary);
      setBriefPresetVersion((v) => v + 1);
      window.setTimeout(() => {
        scrollToContact();
      }, 60);
    },
    [scrollToContact],
  );

  const handleGetTemplate = useCallback(
    (project: ProjectItem) => {
      setSelectedService(project.inquiryValue);
      setBriefPreset(
        `Interested in launching a website based on the "${project.title}" template (${project.category}). Please share customization options, pricing, and launch timeline.`,
      );
      setBriefPresetVersion((v) => v + 1);
      setActiveTemplatePreview(null);
      setActiveCaseStudy(null);
      window.setTimeout(() => {
        scrollToContact();
      }, 60);
    },
    [scrollToContact],
  );

  return (
    <div className="relative min-h-screen bg-[#090D16] text-slate-100">
      {/* Global Subtle Architectural Dot & Line Grid Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 global-tech-grid [mask-image:radial-gradient(ellipse_92%_85%_at_50%_20%,#000_22%,transparent_100%)]"
      />

      <div className="relative z-10">
        <Navbar
          onStartProject={scrollToContact}
          onSelectIndustry={handleSelectIndustry}
        />

        <main>
        <Hero onBookConsultation={scrollToContact} />
        <MarqueeTicker />
        <Services onSelectService={handleSelectServiceForInquiry} />
        <Industries
          highlightedId={highlightedIndustry}
          onDiscussProject={scrollToContact}
        />
        <Portfolio
          onOpenCaseStudy={setActiveCaseStudy}
          onOpenTemplatePreview={setActiveTemplatePreview}
          onGetTemplate={handleGetTemplate}
          onRequestCustomSite={() =>
            handleSelectServiceForInquiry('Dynamic Website + Admin Panel (Starting ₹4,999/-)')
          }
        />
        <Testimonials />
        <ProcessAndFounder />
        <Pricing
          onSelectPlan={handleSelectServiceForInquiry}
          onApplyEstimate={handleApplyEstimate}
        />
        <FaqSection />
        <ContactFooter
          selectedService={selectedService}
          onSelectedServiceChange={setSelectedService}
          briefPreset={briefPreset}
          briefPresetVersion={briefPresetVersion}
        />
        </main>
      </div>

      <CaseStudyModal
        project={activeCaseStudy}
        onClose={() => setActiveCaseStudy(null)}
        onRequestSimilar={handleSelectServiceForInquiry}
      />

      <TemplatePreviewModal
        project={activeTemplatePreview}
        onClose={() => setActiveTemplatePreview(null)}
        onBuildSimilar={handleGetTemplate}
      />
    </div>
  );
}
