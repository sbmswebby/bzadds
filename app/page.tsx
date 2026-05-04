'use client';
/* eslint-disable react-hooks/static-components */
import React, { useState, useEffect, useRef } from 'react';

/**
 * BZ ADS — AWARDS-LEVEL WEBSITE
 * 
 * Design Philosophy:
 * - Bold minimalism with disruptive energy
 * - Editorial typography at scale
 * - Scroll-triggered reveals for narrative control
 * - Asymmetric layouts that break convention
 * - Performance-optimized animations
 * 
 * Technical Stack:
 * - React 18+ with TypeScript patterns
 * - Tailwind CSS utilities only
 * - CSS transforms for performance
 * - Intersection Observer for scroll triggers
 */

// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

interface ServiceCardProps {
  title: string;
  description: string;
  index: number;
}

interface NavLinkProps {
  href: string;
  children: React.ReactNode;
  mobile?: boolean;
}

// ============================================================================
// UTILITY: ANIMATED SECTION WITH INTERSECTION OBSERVER
// ============================================================================

/**
 * AnimatedSection Component
 * Wraps content and triggers fade-up animation when scrolled into view
 * Uses Intersection Observer for performance-optimized scroll detection
 */
const AnimatedSection: React.FC<AnimatedSectionProps> = ({ 
  children, 
  className = '',
  delay = 0 
}) => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1, rootMargin: '50px' }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0' 
          : 'opacity-0 translate-y-12'
      } ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

// ============================================================================
// HEADER COMPONENT WITH STICKY NAVIGATION
// ============================================================================

/**
 * Header Component
 * Sticky navigation that reduces on scroll
 * Mobile-responsive with hamburger menu
 */
const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavLink: React.FC<NavLinkProps> = ({ href, children, mobile = false }) => (
    <a
      href={href}
      className={`
        ${mobile ? 'block text-2xl' : 'text-sm'}
        font-medium tracking-wider uppercase
        hover:text-[#0066FF] transition-colors duration-300
        relative group
      `}
      onClick={() => mobile && setMobileMenuOpen(false)}
    >
      {children}
      <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#0066FF] group-hover:w-full transition-all duration-300" />
    </a>
  );

  return (
    <>
      <header 
        className={`
          fixed top-0 left-0 right-0 z-50 
          transition-all duration-500 ease-out
          ${scrolled 
            ? 'bg-[#0A0A0A]/95 backdrop-blur-md py-4' 
            : 'bg-transparent py-6'
          }
        `}
      >
        <nav className="max-w-[1600px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a 
            href="#home" 
            className="text-2xl md:text-3xl font-bold tracking-tighter hover:text-[#0066FF] transition-colors duration-300"
          >
            BZ<span className="text-[#0066FF]">.</span>ADS
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-10">
            <NavLink href="#about">About</NavLink>
            <NavLink href="#services">Services</NavLink>
            <NavLink href="#portfolio">Portfolio</NavLink>
            <NavLink href="#updates">Updates</NavLink>
            <NavLink href="#contact">Contact</NavLink>
            <a 
              href="#register"
              className="px-6 py-2 bg-[#0066FF] text-white text-sm font-medium tracking-wider uppercase hover:bg-[#0052CC] transition-colors duration-300"
            >
              Register
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5 group"
            aria-label="Toggle menu"
          >
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? 'opacity-0' : ''}`} />
            <span className={`w-6 h-0.5 bg-white transition-all duration-300 ${mobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
          </button>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`
          fixed inset-0 z-40 bg-[#0A0A0A] lg:hidden
          transition-all duration-500 ease-out
          ${mobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'}
        `}
      >
        <div className={`
          flex flex-col items-start justify-center h-full px-12 space-y-8
          transition-transform duration-500 ease-out
          ${mobileMenuOpen ? 'translate-y-0' : 'translate-y-8'}
        `}>
          <NavLink href="#about" mobile>About</NavLink>
          <NavLink href="#services" mobile>Services</NavLink>
          <NavLink href="#portfolio" mobile>Portfolio</NavLink>
          <NavLink href="#updates" mobile>Updates</NavLink>
          <NavLink href="#contact" mobile>Contact</NavLink>
          <a 
            href="#register"
            onClick={() => setMobileMenuOpen(false)}
            className="px-8 py-3 bg-[#0066FF] text-white text-xl font-medium tracking-wider uppercase hover:bg-[#0052CC] transition-colors duration-300 mt-4"
          >
            Register
          </a>
        </div>
      </div>
    </>
  );
};

// ============================================================================
// HERO SECTION WITH PARALLAX EFFECT
// ============================================================================

/**
 * Hero Section
 * Large-scale typography with scroll-based parallax
 * Establishes emotional tone in first 3 seconds
 */
const HeroSection: React.FC = () => {
  const [scrollY, setScrollY] = useState<number>(0);

  useEffect(() => {
    const handleScroll = (): void => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section 
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#0A0A0A]"
    >
      {/* Parallax Background */}
      <div 
        className="absolute inset-0 bg-gradient-to-br from-[#0A0A0A] via-[#0A0A0A] to-[#001133] opacity-60"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      />

      {/* Grid Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="h-full w-full" style={{
          backgroundImage: 'linear-gradient(#FAFAFA 1px, transparent 1px), linear-gradient(90deg, #FAFAFA 1px, transparent 1px)',
          backgroundSize: '80px 80px'
        }} />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[1600px] mx-auto px-6 md:px-12 text-center">
        <AnimatedSection delay={200}>
          <h1 className="text-[clamp(3rem,8vw,9rem)] font-bold leading-[0.95] tracking-tighter mb-8">
            Advertising<br />
            <span className="text-[#0066FF]">as Art</span>
          </h1>
        </AnimatedSection>

        <AnimatedSection delay={400}>
          <p className="text-[clamp(1rem,2vw,1.25rem)] text-[#B3B3B3] max-w-3xl mx-auto leading-relaxed mb-12">
            We craft advertising solutions that captivate audiences, drive success, 
            and make your brand stand out. We understand the art of compelling 
            storytelling and the science of effective advertising.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={600}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href="#services"
              className="px-10 py-4 bg-[#0066FF] text-white text-sm font-semibold tracking-wider uppercase hover:bg-[#0052CC] transition-all duration-300 hover:scale-105"
            >
              Explore Services
            </a>
            <a 
              href="#contact"
              className="px-10 py-4 border-2 border-white text-white text-sm font-semibold tracking-wider uppercase hover:bg-white hover:text-[#0A0A0A] transition-all duration-300"
            >
              Get Started
            </a>
          </div>
        </AnimatedSection>

        {/* Scroll Indicator */}
        <AnimatedSection delay={800} className="mt-20">
          <div className="flex flex-col items-center gap-3">
            <span className="text-xs tracking-[0.3em] uppercase text-[#737373]">Scroll</span>
            <div className="w-[1px] h-16 bg-gradient-to-b from-[#737373] to-transparent" />
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};

// ============================================================================
// SERVICE CARD COMPONENT
// ============================================================================

/**
 * ServiceCard Component
 * Individual service with hover effects
 * Staggered reveal based on index
 */
const ServiceCard: React.FC<ServiceCardProps> = ({ title, description, index }) => {
  return (
    <AnimatedSection delay={index * 100}>
      <div className="group relative h-full p-8 bg-[#0F0F0F] border border-[#1A1A1A] hover:border-[#0066FF]/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-[#0066FF]/10">
        {/* Index Number */}
        <div className="absolute top-6 right-6 text-6xl font-bold text-[#0066FF]/10 group-hover:text-[#0066FF]/20 transition-colors duration-500">
          {String(index + 1).padStart(2, '0')}
        </div>

        {/* Content */}
        <div className="relative z-10">
          <h3 className="text-xl md:text-2xl font-bold mb-4 group-hover:text-[#0066FF] transition-colors duration-300">
            {title}
          </h3>
          <p className="text-[#B3B3B3] leading-relaxed">
            {description}
          </p>
        </div>

        {/* Hover Accent */}
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-[#0066FF] to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
      </div>
    </AnimatedSection>
  );
};

// ============================================================================
// SERVICES GRID SECTION
// ============================================================================

/**
 * Services Grid
 * Asymmetric layout showcasing all 13 services
 * Optimized for visual hierarchy
 */
const ServicesSection: React.FC = () => {
  const services = [
    { title: 'Creative Concept Development', description: 'We craft innovative and engaging ad concepts that ensure your brand\'s message is heard.' },
    { title: 'Video Production', description: 'From concept to final cut, we bring your ideas to life through professional video production services.' },
    { title: 'Print Advertisements', description: 'Visually stunning ad materials for print, from posters to flyers that leave lasting impressions.' },
    { title: 'Broadcast Advertisements', description: 'Television and radio commercials that deliver your message effectively to mass audiences.' },
    { title: 'Digital Advertisements', description: 'Banner ads, social media campaigns, and PPC strategies that dominate the digital landscape.' },
    { title: 'Outdoor Advertisements', description: 'Eye-catching billboards and transit ads that ensure your brand is seen where it matters.' },
    { title: 'Printed Materials', description: 'From brochures to catalogues, we design materials that reflect your brand\'s excellence.' },
    { title: 'Digital Content', description: 'Content marketing that informs, engages, and subtly promotes your product or service.' },
    { title: 'Sponsorship', description: 'Align your brand with events and causes that matter for heightened visibility and impact.' },
    { title: 'Influencer Advertisements', description: 'Collaborate with influencers to amplify your brand\'s reach and authenticity.' },
    { title: 'Interactive Advertisements', description: 'Engage your audience with interactive ads, quizzes, and polls that drive participation.' },
    { title: 'Telemarketing', description: 'Reach potential customers directly through strategic phone-based promotions.' },
    { title: 'Remarketing/Retargeting', description: 'Re-engage visitors with targeted online ads after they leave your website.' },
  ];

  return (
    <section id="services" className="py-32 px-6 md:px-12 bg-[#0A0A0A]">
      <div className="max-w-[1600px] mx-auto">
        {/* Section Header */}
        <AnimatedSection>
          <div className="mb-20">
            <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-tighter mb-6">
              What We Do<span className="text-[#0066FF]">.</span>
            </h2>
            <p className="text-xl text-[#B3B3B3] max-w-2xl">
              A comprehensive suite of advertising services tailored to amplify 
              your brands voice across every channel.
            </p>
          </div>
        </AnimatedSection>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard
              key={index}
              title={service.title}
              description={service.description}
              index={index}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// ABOUT SECTION
// ============================================================================

/**
 * About Section
 * Company story, press, and conferences
 * Editorial layout with large typography
 */
const AboutSection: React.FC = () => {
  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-[#0F0F0F]">
      <div className="max-w-[1600px] mx-auto">
        <AnimatedSection>
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-tighter mb-20">
            About Us<span className="text-[#0066FF]">.</span>
          </h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Company Story */}
          <AnimatedSection delay={200}>
            <div>
              <h3 className="text-3xl font-bold mb-6 text-[#0066FF]">Our Story</h3>
              <p className="text-lg text-[#B3B3B3] leading-relaxed mb-6">
                BZ ADS is not just an advertising agency; we are a team of creative 
                minds who love telling stories that resonate with audiences.
              </p>
              <p className="text-lg text-[#B3B3B3] leading-relaxed">
                Discover more about our journey, values, and what makes us unique 
                in the world of advertising.
              </p>
            </div>
          </AnimatedSection>

          {/* Press */}
          <AnimatedSection delay={300}>
            <div>
              <h3 className="text-3xl font-bold mb-6 text-[#0066FF]">Press</h3>
              <p className="text-lg text-[#B3B3B3] leading-relaxed">
                Stay updated with our latest media coverage, press releases, and 
                news articles about BZ ADS. Were proud to be recognized as 
                industry leaders in creative advertising.
              </p>
            </div>
          </AnimatedSection>

          {/* Annual Conferences */}
          <AnimatedSection delay={400} className="lg:col-span-2">
            <div className="p-12 bg-[#0A0A0A] border border-[#1A1A1A]">
              <h3 className="text-3xl font-bold mb-6 text-[#0066FF]">Annual Conferences</h3>
              <p className="text-lg text-[#B3B3B3] leading-relaxed mb-8">
                Join us at our annual conferences, where we share insights, trends, 
                and innovations in the advertising industry. Dont miss out on the 
                opportunity to connect and learn from the best.
              </p>
              <a 
                href="#register"
                className="inline-block px-8 py-3 bg-[#0066FF] text-white text-sm font-semibold tracking-wider uppercase hover:bg-[#0052CC] transition-colors duration-300"
              >
                Register for Next Event
              </a>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// CTA SECTION (REQUEST QUOTE)
// ============================================================================

/**
 * CTA Section
 * Request quote form with bold typography
 */
const CTASection: React.FC = () => {
  return (
    <section id="contact" className="py-32 px-6 md:px-12 bg-[#0A0A0A] relative overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#0066FF]/5 to-transparent" />

      <div className="max-w-[1600px] mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left: Copy */}
          <AnimatedSection>
            <div>
              <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-tighter mb-8">
                Lets Create<br />
                <span className="text-[#0066FF]">Something Great</span>
              </h2>
              <p className="text-xl text-[#B3B3B3] leading-relaxed mb-8">
                Ready to get started? Request a quote for your advertising project, 
                and we`ll get back to you with a personalized proposal.
              </p>
              
              {/* Contact Methods */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#0066FF]/10 flex items-center justify-center">
                    <span className="text-[#0066FF] text-xl">📞</span>
                  </div>
                  <div>
                    <p className="text-sm text-[#737373] uppercase tracking-wider">Call Us</p>
                    <p className="text-white">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-[#0066FF]/10 flex items-center justify-center">
                    <span className="text-[#0066FF] text-xl">✉️</span>
                  </div>
                  <div>
                    <p className="text-sm text-[#737373] uppercase tracking-wider">Email Us</p>
                    <p className="text-white">hello@bzads.com</p>
                  </div>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Right: Quote Request Card */}
          <AnimatedSection delay={200}>
            <div className="p-10 bg-[#0F0F0F] border border-[#1A1A1A]">
              <h3 className="text-2xl font-bold mb-6">Request a Quote</h3>
              <div className="space-y-6">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-6 py-4 bg-[#0A0A0A] border border-[#1A1A1A] text-white placeholder-[#737373] focus:border-[#0066FF] focus:outline-none transition-colors duration-300"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-6 py-4 bg-[#0A0A0A] border border-[#1A1A1A] text-white placeholder-[#737373] focus:border-[#0066FF] focus:outline-none transition-colors duration-300"
                />
                <textarea
                  placeholder="Tell us about your project"
                  rows={5}
                  className="w-full px-6 py-4 bg-[#0A0A0A] border border-[#1A1A1A] text-white placeholder-[#737373] focus:border-[#0066FF] focus:outline-none transition-colors duration-300 resize-none"
                />
                <button
                  onClick={() => alert('Quote request submitted! We\'ll be in touch soon.')}
                  className="w-full px-8 py-4 bg-[#0066FF] text-white font-semibold tracking-wider uppercase hover:bg-[#0052CC] transition-all duration-300 hover:scale-105"
                >
                  Send Request
                </button>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// PORTFOLIO & TESTIMONIALS SECTION
// ============================================================================

/**
 * Portfolio Section
 * Showcases work with testimonials
 */
const PortfolioSection: React.FC = () => {
  const testimonials = [
    {
      quote: "BZ ADS transformed our brand identity. Their creative approach exceeded all expectations.",
      author: "Sarah Mitchell",
      company: "TechVision Inc."
    },
    {
      quote: "The team's attention to detail and strategic thinking delivered remarkable ROI.",
      author: "Marcus Chen",
      company: "Innovate Labs"
    },
    {
      quote: "Working with BZ ADS felt like having an extension of our own creative team.",
      author: "Elena Rodriguez",
      company: "Global Brands Co."
    }
  ];

  return (
    <section id="portfolio" className="py-32 px-6 md:px-12 bg-[#0F0F0F]">
      <div className="max-w-[1600px] mx-auto">
        <AnimatedSection>
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-tighter mb-8">
            Our Work<span className="text-[#0066FF]">.</span>
          </h2>
          <p className="text-xl text-[#B3B3B3] max-w-2xl mb-20">
            Browse our portfolio to see examples of our work, and read testimonials 
            from clients who have experienced the transformative power of BZ ADS.
          </p>
        </AnimatedSection>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <AnimatedSection key={index} delay={index * 150}>
              <div className="p-8 bg-[#0A0A0A] border border-[#1A1A1A] hover:border-[#0066FF]/50 transition-all duration-500 h-full">
                <p className="text-lg text-[#B3B3B3] italic mb-6 leading-relaxed">
                  {testimonial.quote}
                </p>
                <div className="border-t border-[#1A1A1A] pt-4">
                  <p className="font-semibold text-white">{testimonial.author}</p>
                  <p className="text-sm text-[#737373]">{testimonial.company}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// UPDATES SECTION
// ============================================================================

/**
 * Updates/Blog Section
 * Latest industry insights
 */
const UpdatesSection: React.FC = () => {
  const updates = [
    { title: "2024 Advertising Trends Report", date: "Dec 2024", category: "Research" },
    { title: "AI in Creative Development", date: "Nov 2024", category: "Technology" },
    { title: "Award-Winning Campaign Breakdown", date: "Oct 2024", category: "Case Study" }
  ];

  return (
    <section id="updates" className="py-32 px-6 md:px-12 bg-[#0A0A0A]">
      <div className="max-w-[1600px] mx-auto">
        <AnimatedSection>
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-tighter mb-8">
            Latest Updates<span className="text-[#0066FF]">.</span>
          </h2>
          <p className="text-xl text-[#B3B3B3] max-w-2xl mb-20">
            Stay informed about the latest advertising trends, insights, and 
            industry news through our blog.
          </p>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {updates.map((update, index) => (
            <AnimatedSection key={index} delay={index * 100}>
              <a 
                href="#updates"
                className="group block p-8 bg-[#0F0F0F] border border-[#1A1A1A] hover:border-[#0066FF]/50 transition-all duration-500 hover:-translate-y-2"
              >
                <span className="text-xs text-[#0066FF] font-semibold tracking-wider uppercase mb-3 block">
                  {update.category}
                </span>
                <h3 className="text-2xl font-bold mb-4 group-hover:text-[#0066FF] transition-colors duration-300">
                  {update.title}
                </h3>
                <p className="text-[#737373] text-sm">{update.date}</p>
              </a>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// REGISTER SECTION
// ============================================================================

/**
 * Register/Careers Section
 * Join the team
 */
const RegisterSection: React.FC = () => {
  return (
    <section id="register" className="py-32 px-6 md:px-12 bg-[#0F0F0F]">
      <div className="max-w-[1600px] mx-auto text-center">
        <AnimatedSection>
          <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-bold leading-[0.95] tracking-tighter mb-8">
            Join Our Team<span className="text-[#0066FF]">.</span>
          </h2>
          <p className="text-xl text-[#B3B3B3] max-w-3xl mx-auto mb-12">
            Are you a creative professional looking to join our team? Explore career 
            opportunities at BZ ADS and be part of a team thats redefining advertising.
          </p>
          <a 
            href="#register"
            className="inline-block px-12 py-5 bg-[#0066FF] text-white text-sm font-semibold tracking-wider uppercase hover:bg-[#0052CC] transition-all duration-300 hover:scale-105"
          >
            View Open Positions
          </a>
        </AnimatedSection>
      </div>
    </section>
  );
};

// ============================================================================
// FOOTER COMPONENT
// ============================================================================

/**
 * Footer Component
 * Comprehensive site links and social
 */
const Footer: React.FC = () => {
  return (
    <footer className="py-20 px-6 md:px-12 bg-[#0A0A0A] border-t border-[#1A1A1A]">
      <div className="max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-3xl font-bold mb-4">
              BZ<span className="text-[#0066FF]">.</span>ADS
            </h3>
            <p className="text-[#737373] leading-relaxed">
              Crafting advertising solutions that captivate audiences and drive success.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#about" className="text-[#737373] hover:text-[#0066FF] transition-colors duration-300">About Us</a></li>
              <li><a href="#services" className="text-[#737373] hover:text-[#0066FF] transition-colors duration-300">Services</a></li>
              <li><a href="#portfolio" className="text-[#737373] hover:text-[#0066FF] transition-colors duration-300">Portfolio</a></li>
              <li><a href="#updates" className="text-[#737373] hover:text-[#0066FF] transition-colors duration-300">Updates</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4">Services</h4>
            <ul className="space-y-2">
              <li><a href="#services" className="text-[#737373] hover:text-[#0066FF] transition-colors duration-300">Video Production</a></li>
              <li><a href="#services" className="text-[#737373] hover:text-[#0066FF] transition-colors duration-300">Digital Ads</a></li>
              <li><a href="#services" className="text-[#737373] hover:text-[#0066FF] transition-colors duration-300">Print Media</a></li>
              <li><a href="#services" className="text-[#737373] hover:text-[#0066FF] transition-colors duration-300">Brand Strategy</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold tracking-wider uppercase mb-4">Get in Touch</h4>
            <ul className="space-y-2">
              <li className="text-[#737373]"><a href="mailto:infomultaigroup@gmail.com">infomultaigroup@gmail.com</a></li>
              <li className="text-[#737373]"><a href="tel:+917995514547">+91 79955 14547</a></li>
              <li className="text-[#737373]"><a href="https://wa.me/918897955253" target="_blank" rel="noopener noreferrer" className="hover:text-white transition flex items-center gap-2">
               WhatsApp
            </a></li>
              <li className="text-[#737373] mt-4">
                 Hyderabad, India
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-[#1A1A1A] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#737373] text-sm">
            © 2024 BZ ADS. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-[#737373] hover:text-[#0066FF] transition-colors duration-300">Twitter</a>
            <a href="#" className="text-[#737373] hover:text-[#0066FF] transition-colors duration-300">LinkedIn</a>
            <a href="#" className="text-[#737373] hover:text-[#0066FF] transition-colors duration-300">Instagram</a>
            <a href="#" className="text-[#737373] hover:text-[#0066FF] transition-colors duration-300">Behance</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============================================================================
// MAIN APP COMPONENT
// ============================================================================

/**
 * Main App Component
 * Orchestrates all sections with smooth scroll
 */
const App: React.FC = () => {
  useEffect(() => {
    // Smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';
  }, []);

  return (
    <div className="bg-[#0A0A0A] text-white antialiased">
      <Header />
      <main>
        <HeroSection />
        <ServicesSection />
        <AboutSection />
        <CTASection />
        <PortfolioSection />
        <UpdatesSection />
        <RegisterSection />
      </main>
      <Footer />
    </div>
  );
};

export default App;