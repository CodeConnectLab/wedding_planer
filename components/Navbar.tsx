'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useRef } from 'react';
import { usePathname } from 'next/navigation';
import { FaBars, FaTimes, FaChevronDown, FaPhone } from 'react-icons/fa';
import useSiteConfig from '@/components/useSiteConfig';
import { telHref, BRAND_LOGO, BRAND_LOGO_LIGHT } from '@/lib/siteDefaults';
import { GUIDE_LINKS } from '@/lib/guideLinks';

export default function Navbar() {
  const { settings, services } = useSiteConfig();
  const weddingServices = services.filter((s) => s.category === 'wedding');
  const eventServices = services.filter((s) => s.category === 'event');
  const phoneHref = telHref(settings.phone);
  // The brand logo has its own light version; a custom upload is simply turned white.
  const isBrandLogo = settings.logo === BRAND_LOGO;
  const [isOpen, setIsOpen]           = useState(false);
  const [isScrolled, setIsScrolled]   = useState(false);
  // Only the homepage has a full-bleed hero behind the navbar; other pages need the solid style.
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [guidesOpen, setGuidesOpen] = useState(false);
  const [mobileGuides, setMobileGuides] = useState(false);
  const guidesRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const timeoutRef  = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (guidesRef.current && !guidesRef.current.contains(e.target as Node)) {
        setGuidesOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Keep the page behind the open mobile menu from scrolling.
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleServicesEnter = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setServicesOpen(true);
  };

  const handleServicesLeave = () => {
    timeoutRef.current = setTimeout(() => setServicesOpen(false), 180);
  };

  const solid = isScrolled || pathname !== '/';

  const navLinkClass = `
    relative font-sans text-sm font-[500] tracking-wide transition-colors duration-300
    ${solid ? 'text-primary hover:text-accent' : 'text-white hover:text-champagne'}
    after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1.5px]
    after:bg-accent after:transition-all after:duration-300 hover:after:w-full
  `;

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[200] transition-all duration-500 ${
          solid
            ? 'bg-ivory/95 backdrop-blur-sm shadow-premium border-b border-champagne/30'
            : 'bg-transparent'
        }`}
      >
        <div className="container-custom">
          <div className="flex justify-between items-center h-20 sm:h-24">
            {/* Logo */}
            <Link href="/" className="flex items-center flex-shrink-0">
              <div className="relative w-48 h-16 sm:w-60 sm:h-[76px] xl:w-56 2xl:w-60">
                <Image
                  src={isBrandLogo && !solid ? BRAND_LOGO_LIGHT : settings.logo}
                  alt={settings.companyName}
                  fill
                  sizes="240px"
                  className={`object-contain object-left ${
                    isBrandLogo || solid ? '' : 'brightness-0 invert'
                  }`}
                  priority
                />
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden xl:flex items-center gap-6 2xl:gap-8">
              <Link href="/" className={navLinkClass}>Home</Link>
              <Link href="/about" className={navLinkClass}>About</Link>

              {/* Services Dropdown */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={handleServicesEnter}
                onMouseLeave={handleServicesLeave}
              >
                <button
                  className={`${navLinkClass} flex items-center gap-1.5 bg-transparent border-0 cursor-pointer`}
                  onClick={() => setServicesOpen(!servicesOpen)}
                >
                  Services
                  <FaChevronDown
                    className={`text-xs transition-transform duration-300 ${servicesOpen ? 'rotate-180' : ''}`}
                  />
                </button>

                {/* Mega Dropdown */}
                {servicesOpen && (
                  <div
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] glass-card rounded-2xl p-6 shadow-premium-lg border border-champagne/30"
                    onMouseEnter={handleServicesEnter}
                    onMouseLeave={handleServicesLeave}
                  >
                    <div className="grid grid-cols-2 gap-x-8 gap-y-1">
                      <div>
                        <p className="eyebrow text-xs mb-3 pb-2 border-b border-champagne/30">
                          Wedding Services
                        </p>
                        {weddingServices.map((s) => (
                          <Link
                            key={`${s.category}-${s.href}`}
                            href={s.href}
                            className="flex items-center gap-2.5 py-2 px-2 rounded-lg text-sm text-warmgray hover:text-accent hover:bg-blush/40 transition-all duration-200 group"
                            onClick={() => setServicesOpen(false)}
                          >
                            <span className="text-base group-hover:scale-110 transition-transform">{s.icon}</span>
                            <span className="font-sans font-[450]">{s.title}</span>
                          </Link>
                        ))}
                      </div>
                      <div>
                        <p className="eyebrow text-xs mb-3 pb-2 border-b border-champagne/30">
                          Events & Celebrations
                        </p>
                        {eventServices.map((s) => (
                          <Link
                            key={`${s.category}-${s.href}`}
                            href={s.href}
                            className="flex items-center gap-2.5 py-2 px-2 rounded-lg text-sm text-warmgray hover:text-accent hover:bg-blush/40 transition-all duration-200 group"
                            onClick={() => setServicesOpen(false)}
                          >
                            <span className="text-base group-hover:scale-110 transition-transform">{s.icon}</span>
                            <span className="font-sans font-[450]">{s.title}</span>
                          </Link>
                        ))}
                      </div>
                    </div>
                    <div className="mt-4 pt-4 border-t border-champagne/30 flex justify-between items-center">
                      <Link
                        href="/services"
                        className="text-accent text-sm font-[600] font-sans hover:text-burgundy transition-colors"
                        onClick={() => setServicesOpen(false)}
                      >
                        View All Services →
                      </Link>
                      <Link
                        href="/contact"
                        className="btn-gold text-xs py-2.5 px-5"
                        onClick={() => setServicesOpen(false)}
                      >
                        <span>Book Consultation</span>
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link href="/gallery" className={navLinkClass}>Gallery</Link>

              {/* Guides Dropdown */}
              <div
                ref={guidesRef}
                className="relative"
                onMouseEnter={() => setGuidesOpen(true)}
                onMouseLeave={() => setGuidesOpen(false)}
              >
                <button
                  className={`${navLinkClass} flex items-center gap-1.5 bg-transparent border-0 cursor-pointer`}
                  onClick={() => setGuidesOpen(true)}
                  aria-expanded={guidesOpen}
                >
                  Guides
                  <FaChevronDown className={`text-xs transition-transform duration-300 ${guidesOpen ? 'rotate-180' : ''}`} />
                </button>
                {guidesOpen && (
                  // pt-4 (not a margin) keeps the pointer inside while moving to the menu
                  <div className="absolute top-full left-1/2 -translate-x-1/2 pt-4 w-[360px]">
                    <div className="bg-ivory rounded-2xl p-3 shadow-premium-lg border border-champagne/50">
                      {GUIDE_LINKS.map((g) => (
                        <Link
                          key={g.slug}
                          href={`/${g.slug}`}
                          className="block py-2 px-3 rounded-lg font-sans text-sm text-primary hover:text-accent hover:bg-blush/60 transition-colors"
                          onClick={() => setGuidesOpen(false)}
                        >
                          {g.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <Link href="/blogs" className={navLinkClass}>Blog</Link>
              <Link href="/faqs" className={navLinkClass}>FAQs</Link>

              {/* Phone + CTA */}
              <a
                href={phoneHref}
                className={`flex items-center gap-1.5 whitespace-nowrap text-sm font-[500] transition-colors duration-300 ${
                  solid ? 'text-accent' : 'text-champagne'
                }`}
              >
                <FaPhone className="text-xs" />
                <span className="font-sans">{settings.phone}</span>
              </a>

              <Link
                href="/contact"
                className={`btn-gold whitespace-nowrap text-xs py-2.5 px-6 ${!solid ? 'brightness-110' : ''}`}
              >
                <span>Plan Your Wedding</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`xl:hidden text-2xl transition-all duration-300 p-2 rounded-xl ${
                solid
                  ? 'text-primary'
                  : 'text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.7)]'
              }`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-[205] bg-primary/60 backdrop-blur-sm xl:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Mobile Menu Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-[85vw] max-w-80 z-[210] bg-ivory shadow-premium-lg transform transition-transform duration-500 ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        } xl:hidden overflow-y-auto`}
      >
        <div className="p-6 pt-6">
          {/* Logo + close button */}
          <div className="flex justify-between items-center gap-3 mb-6">
            <div className="relative w-48 h-16 min-w-0">
              <Image src={settings.logo} alt={settings.companyName} fill sizes="192px" className="object-contain object-left" />
            </div>
            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close menu"
              className="w-11 h-11 flex-shrink-0 rounded-full bg-blush flex items-center justify-center text-primary"
            >
              <FaTimes />
            </button>
          </div>

          <nav className="space-y-1">
            {[
              { label: 'Home', href: '/' },
              { label: 'About', href: '/about' },
              { label: 'Gallery', href: '/gallery' },
              { label: 'Blog', href: '/blogs' },
              { label: 'FAQs', href: '/faqs' },
              { label: 'Contact', href: '/contact' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="block py-3 px-4 text-primary hover:text-accent hover:bg-blush/40 font-sans font-[500] rounded-xl transition-all duration-200"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}

            {/* Services accordion */}
            <button
              className="w-full flex items-center justify-between py-3 px-4 text-primary hover:text-accent hover:bg-blush/40 font-sans font-[500] rounded-xl transition-all duration-200"
              onClick={() => setMobileServices(!mobileServices)}
            >
              <span>Services</span>
              <FaChevronDown className={`text-xs transition-transform duration-300 ${mobileServices ? 'rotate-180' : ''}`} />
            </button>

            {mobileServices && (
              <div className="ml-4 space-y-1 border-l-2 border-champagne/50 pl-4">
                {[...weddingServices, ...eventServices].map((s) => (
                  <Link
                    key={`${s.category}-${s.href}`}
                    href={s.href}
                    className="flex items-center gap-2 py-2 px-3 text-sm text-warmgray hover:text-accent rounded-lg transition-colors"
                    onClick={() => setIsOpen(false)}
                  >
                    <span>{s.icon}</span>
                    <span className="font-sans">{s.title}</span>
                  </Link>
                ))}
              </div>
            )}
            {/* Guides accordion */}
            <button
              className="w-full flex items-center justify-between py-3 px-4 text-primary hover:text-accent hover:bg-blush/40 font-sans font-[500] rounded-xl transition-all duration-200"
              onClick={() => setMobileGuides(!mobileGuides)}
              aria-expanded={mobileGuides}
            >
              <span>Guides</span>
              <FaChevronDown className={`text-xs transition-transform duration-300 ${mobileGuides ? 'rotate-180' : ''}`} />
            </button>

            {mobileGuides && (
              <div className="ml-4 space-y-1 border-l-2 border-champagne/50 pl-4">
                {GUIDE_LINKS.map((g) => (
                  <Link
                    key={g.slug}
                    href={`/${g.slug}`}
                    className="block py-2 px-3 text-sm text-warmgray hover:text-accent rounded-lg transition-colors font-sans"
                    onClick={() => setIsOpen(false)}
                  >
                    {g.label}
                  </Link>
                ))}
              </div>
            )}
          </nav>

          <div className="mt-8 space-y-3">
            <a
              href={phoneHref}
              className="flex items-center justify-center gap-2 py-3 px-6 rounded-full border-2 border-accent text-accent font-sans font-[600] text-sm"
            >
              <FaPhone className="text-xs" />
              {settings.phone}
            </a>
            <Link
              href="/contact"
              className="btn-gold block text-center py-3"
              onClick={() => setIsOpen(false)}
            >
              <span>Plan Your Wedding</span>
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
