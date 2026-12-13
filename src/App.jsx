import { useEffect, useState } from 'react';
import './construction.css';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BadgeDollarSign,
  Building2, Camera, Check, ChevronDown, Clock3, FileCheck2, FileText,
  Menu, MessageCircle, MapPin, Navigation, Receipt, Search, ShieldCheck,
  Smartphone, UsersRound, Workflow, X,
} from 'lucide-react';

const APP_URL = import.meta.env.VITE_APP_URL || 'https://legal-case-managment-system-front-end.onrender.com';
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || '';

const heroSlides = [
  { image: '/images/hero-office.webp', alt: 'Legal operations manager reviewing a property service request', label: 'Clear coordination from the office', eyebrow: 'OFFICE COORDINATION' },
  { image: '/images/hero-field.webp', alt: 'Field professional checking service details at a property', label: 'Field updates, right where work happens', eyebrow: 'MOBILE FIELD WORK' },
  { image: '/images/hero-team.webp', alt: 'Office and field team reviewing a property assignment together', label: 'A connected team from request to follow-up', eyebrow: 'CLIENT SERVICE' },
];

const services = [
  { icon: FileText, name: 'Service of process', short: 'Summons & legal documents', text: 'Coordinate document service requests with clear assignment details, field updates, and completion evidence.' },
  { icon: Building2, name: 'Property setouts', short: 'Scheduled property work', text: 'Arrange setout services with defined timing, crew instructions, and a record of field activity.' },
  { icon: Camera, name: 'Property cleanouts', short: 'Trashout & site updates', text: 'Coordinate property cleanout work and keep submitted photos connected to the service for office review.' },
  { icon: Search, name: 'Location services', short: 'Field location requests', text: 'Organize location-related assignments and keep request details and follow-up together.' },
  { icon: MapPin, name: 'Property valuations', short: 'On-site property checks', text: 'Request property valuation work with a clear service record and supporting field information.' },
];

const faqs = [
  ['Who does relmm serve?', 'relmm supports legal teams, law offices, property managers, owners, and organizations that need legal or property-related field services in the United States.'],
  ['What services can I request?', 'You can contact us about service of process, property setouts, cleanouts, location services, and property valuations. Tell us the service type and location so we can confirm availability and quote the work.'],
  ['How much do services cost?', 'We aim to keep fees low and explain the quote before work begins. Fees depend on the requested service and location. Contact us for current pricing; this site does not publish unconfirmed rate amounts.'],
  ['How will I know what is happening with my request?', 'Our office coordinates the assignment and follows field updates. Crew members can submit status updates, messages, and photos through the mobile workflow so the office has information to review and share.'],
  ['What can the field team do in the mobile app?', 'Crew members can view assigned services and instructions, update progress, message the office, submit photos, and use attendance and clock tools.'],
  ['How are photos and assessments handled?', 'Crew members can capture or choose photos, follow upload progress, and view submitted evidence. If a manager rejects an assessment, the review status and reason help the crew member understand the follow-up needed.'],
  ['Does relmm track a worker’s location continuously?', 'GPS route sharing is optional and depends on device permissions and organization settings. Location access should be limited to authorized people and the configured sharing period.'],
  ['Where are services available?', 'Our service focus is the United States. Availability and pricing can vary by service and location, so please include the property address or ZIP code in your request.'],
];

function Brand({ light = false, onNavigate }) {
  return <a className={`brand ${light ? 'brand-light' : ''}`} href="/" onClick={onNavigate} aria-label="relmm home"><img src="/images/brand-mark.svg" alt=""/><span>relmm<span className="brand-dot">.</span></span></a>;
}

function routeClick(setPage) {
  return (event) => {
    const url = new URL(event.currentTarget.href, window.location.href);
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || url.origin !== window.location.origin) return;
    event.preventDefault();
    const next = url.pathname === '/' ? 'home' : url.pathname.replace(/^\//, '').split('/')[0];
    window.history.pushState({}, '', `${url.pathname}${url.hash}`);
    setPage(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (url.hash) setTimeout(() => document.querySelector(url.hash)?.scrollIntoView({ behavior: 'smooth' }), 40);
  };
}

function Header({ page, setPage }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = routeClick((next) => { setPage(next); setMenuOpen(false); });
  return <>
    <div className="announcement"><span className="announcement-dot"/>U.S. LEGAL & PROPERTY FIELD SERVICES<span className="announcement-divider"/>Low fees. Clear updates. <a href="/#pricing" onClick={navigate}>See how pricing works <ArrowRight size={13}/></a></div>
    <header className="site-header site-header-dark"><div className="container nav-wrap">
      <Brand onNavigate={navigate}/>
      <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        <a className={page === 'services' ? 'active' : ''} href="/services" onClick={navigate}>Services</a>
        <a href="/#mobile-app" onClick={navigate}>Mobile app</a>
        <a href="/about#faq" onClick={navigate}>FAQs</a>
        <a className={page === 'about' ? 'active' : ''} href="/about" onClick={navigate}>About</a>
        <div className="mobile-nav-actions"><a className="nav-login" href={APP_URL}>Client sign in <ArrowUpRight size={14}/></a><a className="button button-neon" href="/about#contact" onClick={navigate}>Request a quote <ArrowRight size={15}/></a></div>
      </nav>
      <div className="nav-actions"><a className="nav-login" href={APP_URL}>Client sign in <ArrowUpRight size={14}/></a><a className="button button-neon" href="/about#contact" onClick={navigate}>Request a quote <ArrowRight size={15}/></a></div>
      <button className="menu-toggle menu-toggle-dark" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X/> : <Menu/>}</button>
    </div></header>
  </>;
}

function Footer({ setPage }) {
  const navigate = routeClick(setPage);
  return <footer className="site-footer"><div className="container footer-main">
    <div><Brand light onNavigate={navigate}/><p>Legal and property field services<br/>with clear, connected updates.</p></div>
    <div className="footer-column"><strong>Services</strong><a href="/services" onClick={navigate}>Explore services</a><a href="/#mobile-app" onClick={navigate}>Mobile app</a><a href="/#pricing" onClick={navigate}>Fees & quotes</a></div>
    <div className="footer-column"><strong>Get in touch</strong><a href="/about#contact" onClick={navigate}>Request a quote</a><a href="/about#faq" onClick={navigate}>FAQs</a><a href={APP_URL}>Client sign in <ArrowUpRight size={13}/></a></div>
    <a className="back-top" href="#top" aria-label="Back to top"><ArrowDown className="up-arrow" size={17}/></a>
  </div><div className="container footer-bottom"><span>© {new Date().getFullYear()} relmm. All rights reserved.</span><span>Serving legal and property operations across the United States.</span></div></footer>;
}

function FAQSection({ setPage, compact = false }) {
  const [openFaq, setOpenFaq] = useState(0);
  const navigate = routeClick(setPage);
  const visibleFaqs = compact ? faqs.slice(0, 5) : faqs;
  return <section className="section faq-section" id={compact ? 'quick-faq' : 'faq'}><div className="container faq-layout">
    <div className="faq-intro"><div className="eyebrow"><span className="eyebrow-dot"/> GOOD TO KNOW</div><h2>{compact ? <>Common<br/><span>questions.</span></> : <>Answers before<br/><span>you order.</span></>}</h2><p>Tell us the service and location you need. We’ll help you understand availability, fees, and the next step.</p><a className="text-link" href="/about#contact" onClick={navigate}>Ask about your request <ArrowRight size={16}/></a></div>
    <div className="faq-list">{visibleFaqs.map(([question, answer], i) => <article className={`faq-item ${openFaq === i ? 'is-open' : ''}`} key={question}><button aria-expanded={openFaq === i} onClick={() => setOpenFaq(openFaq === i ? -1 : i)}><span>{question}</span><span className="faq-toggle">{openFaq === i ? '−' : '+'}</span></button>{openFaq === i && <p>{answer}</p>}</article>)}</div>
  </div></section>;
}

function HomePage({ setPage }) {
  const [slide, setSlide] = useState(0);
  const navigate = routeClick(setPage);
  useEffect(() => { const timer = window.setInterval(() => setSlide(i => (i + 1) % heroSlides.length), 6000); return () => window.clearInterval(timer); }, []);
  const move = (direction) => setSlide(i => (i + direction + heroSlides.length) % heroSlides.length);
  const current = heroSlides[slide];
  return <main className="page-enter" key="home">
    <section className="neon-hero" id="top">
      <div className="neon-orb neon-orb-left"/><div className="neon-orb neon-orb-right"/>
      <div className="container neon-hero-inner">
        <div className="neon-copy"><div className="eyebrow neon-eyebrow"><span className="eyebrow-dot"/> FIELD SERVICES FOR LEGAL & PROPERTY TEAMS</div>
          <h1><span>Legal work,</span><br/>moving forward.</h1>
          <p>Service of process and property field support, coordinated with clear updates, photo evidence, and <strong>low, straightforward fees.</strong></p>
          <div className="hero-actions"><a className="button button-neon button-large" href="/about#contact" onClick={navigate}>Request a quote <ArrowRight size={17}/></a><a className="button button-dark-outline button-large" href="/services" onClick={navigate}>View our services <ArrowUpRight size={16}/></a></div>
          <div className="fee-micro"><BadgeDollarSign size={16}/><span>Know the fee before work begins</span><i/>United States service focus</div>
          <div className="hero-value-row"><div><span className="hero-value-icon"><FileCheck2 size={15}/></span><p><strong>Clear scope</strong><small>Know what’s included</small></p></div><div><span className="hero-value-icon"><Smartphone size={15}/></span><p><strong>Field updates</strong><small>Photos and status</small></p></div></div>
        </div>
        <div className="neon-showcase">
          <img className="neon-grid-art" src="/images/neon-grid.svg" alt="" aria-hidden="true"/>
          <div className="showcase-photo" key={current.image}><img src={current.image} alt={current.alt}/><div className="showcase-shade"/><div className="showcase-caption"><span>{current.eyebrow}</span><strong>{current.label}</strong></div><span className="showcase-status"><i/>Service coordination</span></div>
          <div className="showcase-controls"><div className="slider-dots" aria-label="Choose hero image">{heroSlides.map((item, index) => <button key={item.eyebrow} aria-label={`Show image ${index + 1}`} aria-current={slide === index} onClick={() => setSlide(index)}/>)}</div><span className="slider-count">0{slide + 1}<i/>0{heroSlides.length}</span><div className="slider-arrows"><button aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={16}/></button><button aria-label="Next image" onClick={() => move(1)}><ArrowRight size={16}/></button></div></div>
        </div>
      </div>
      <div className="container neon-hero-bottom"><span>LEGAL SUPPORT</span><i/><span>PROPERTY SERVICES</span><i/><span>FIELD UPDATES</span><i/><span>CLIENT FOLLOW-THROUGH</span></div>
    </section>

    <section className="client-intro section"><div className="container intro-grid"><div><div className="eyebrow"><span className="eyebrow-dot"/> FOR THE PEOPLE WHO NEED THE WORK DONE</div><h2>Dependable field work.<br/><span>Without the runaround.</span></h2></div><div><p>Relmm helps law offices, legal teams, and property managers request and coordinate field services. Each request gets clear service details, mobile crew updates, and evidence for office follow-up.</p><a className="text-link" href="/services" onClick={navigate}>Find the right service <ArrowRight size={16}/></a></div></div></section>

    <section className="section services-home" id="services"><div className="container"><div className="section-heading heading-split"><div><div className="eyebrow"><span className="eyebrow-dot"/> WHAT WE DO</div><h2>Field services for<br/><span>real-world needs.</span></h2></div><div><p>Tell us what needs to be done and where. We’ll confirm service availability and provide a clear quote.</p><a className="text-link" href="/services" onClick={navigate}>See all service details <ArrowRight size={16}/></a></div></div><div className="service-card-grid">{services.map(({ icon: Icon, name, short, text }, index) => <article className="service-card" key={name}><span className="service-card-number">0{index + 1}</span><div className="service-card-icon"><Icon size={20}/></div><small>{short}</small><h3>{name}</h3><p>{text}</p><a href="/about#contact" onClick={navigate} aria-label={`Request a quote for ${name}`}><ArrowUpRight size={17}/></a></article>)}</div></div></section>

    <section className="section testimonials-section" id="testimonials"><div className="container"><div className="section-heading testimonial-heading"><div className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> CLIENT FEEDBACK</div><h2>Real experiences.<br/><span>In their own words.</span></h2><p>We’re preparing this space for approved feedback from the clients we serve.</p></div><div className="testimonial-grid"><article className="testimonial-card testimonial-featured"><div className="quote-mark">“</div><span className="testimonial-topic">CLIENT TESTIMONIAL</span><blockquote>Add an approved client quote about working with relmm here.</blockquote><div className="testimonial-attribution"><span className="testimonial-avatar">+</span><div><strong>Client name</strong><small>Organization or role</small></div></div></article><article className="testimonial-card"><span className="testimonial-topic">PRICING EXPERIENCE</span><div className="quote-mark">“</div><p>Add a real client comment about the quote and fee experience.</p><div className="testimonial-attribution"><span className="testimonial-avatar">+</span><div><strong>Client name</strong><small>Organization or role</small></div></div></article><article className="testimonial-card"><span className="testimonial-topic">FIELD UPDATES</span><div className="quote-mark">“</div><p>Add a real client comment about service updates or field evidence.</p><div className="testimonial-attribution"><span className="testimonial-avatar">+</span><div><strong>Client name</strong><small>Organization or role</small></div></div></article></div></div></section>

    <section className="section pricing-section" id="pricing"><div className="container pricing-panel"><div className="pricing-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> FAIR, STRAIGHTFORWARD PRICING</div><h2>Low fees.<br/><span>Clear from the start.</span></h2><p>We know every job has a budget. relmm keeps fees cost-conscious and makes the quote clear before work begins. Pricing depends on the service and location—contact us for current rates.</p><a className="button button-neon button-large" href="/about#contact" onClick={navigate}>Get a clear quote <ArrowRight size={16}/></a><small>We’ll confirm scope, availability, and fees with you before the assignment is scheduled.</small></div><div className="pricing-points"><article><span><BadgeDollarSign/></span><div><strong>Low, practical fees</strong><p>Request only the service you need. We’ll explain the cost before proceeding.</p></div></article><article><span><FileCheck2/></span><div><strong>No confusing rate table</strong><p>Get a quote based on the service and property location you provide.</p></div></article><article><span><MessageCircle/></span><div><strong>Talk to a real team</strong><p>Ask questions about the service, timing, and expected follow-up.</p></div></article></div></div></section>

    <section className="section process-section"><div className="container"><div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot"/> SIMPLE TO REQUEST</div><h2>From your request<br/><span>to a clear update.</span></h2><p>Our process keeps the request, field activity, and office communication connected.</p></div><div className="process-grid"><article><span>01</span><h3>Tell us what you need</h3><p>Share the service type, location, timing, and any important instructions.</p></article><article><span>02</span><h3>Confirm the quote</h3><p>We check availability and explain the fee before scheduling the work.</p></article><article><span>03</span><h3>We coordinate the field</h3><p>The assigned crew receives the job details and submits updates through the mobile workflow.</p></article><article><span>04</span><h3>Receive the follow-up</h3><p>Our office reviews status and submitted evidence, then follows up with your team.</p></article></div></div></section>

    <section className="section mobile-app-section" id="mobile-app"><div className="container mobile-app-layout"><div className="mobile-photo"><img src="/images/hero-field.webp" alt="Field crew member using a phone at a property"/><div className="mobile-photo-label"><Smartphone/><span>relmm crew app<br/><small>Instructions, updates, and evidence in the field</small></span></div></div><div className="mobile-app-copy"><div className="eyebrow"><span className="eyebrow-dot"/> FIELD WORK, CONNECTED</div><h2>Mobile tools that help<br/><span>work stay on track.</span></h2><p>The relmm mobile app gives assigned crew a practical place to see what to do and report what happened. The office can review updates without piecing together separate messages and photo threads.</p><div className="mobile-feature-list"><article><span><FileText/></span><div><strong>Open the right job details</strong><p>Check the assigned service, property information, instructions, and work items.</p></div></article><article><span><Camera/></span><div><strong>Submit photos with confidence</strong><p>Capture or choose images, follow upload progress, and see what was submitted.</p></div></article><article><span><MessageCircle/></span><div><strong>Keep the office in the loop</strong><p>Send assignment messages and see assessment review status and feedback.</p></div></article><article><span><Clock3/></span><div><strong>Use time and route tools</strong><p>Clock and attendance tools stay close to assigned work; GPS sharing is optional and permission-based.</p></div></article></div><a className="text-link" href="/services" onClick={navigate}>See how service requests work <ArrowRight size={16}/></a></div></div></section>

    <FAQSection setPage={setPage} compact/>
    <section className="home-cta"><div className="container home-cta-inner"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> START WITH A CLEAR QUOTE</div><h2>Tell us where you need<br/>a hand in the field.</h2></div><a className="button button-neon" href="/about#contact" onClick={navigate}>Request a service quote <ArrowRight size={16}/></a></div></section>
  </main>;
}

function ServicesPage({ setPage }) {
  const navigate = routeClick(setPage);
  return <main className="page-enter" key="services"><section className="service-page-hero"><div className="container page-hero-grid"><div><div className="eyebrow neon-eyebrow"><span className="eyebrow-dot"/> U.S. LEGAL & PROPERTY FIELD SERVICES</div><h1>Field support<br/><span>that follows through.</span></h1><p>Request legal and property services with clear fees, coordinated field assignments, and status information your office can follow.</p><a className="button button-neon button-large" href="/about#contact" onClick={navigate}>Request a quote <ArrowRight size={16}/></a></div><div className="service-hero-image"><img src="/images/hero-team.webp" alt="Office and field colleagues coordinating a service request"/><span>REQUEST · ASSIGN · UPDATE · REVIEW</span></div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot"/> SERVICE CATEGORIES</div><h2>One point of contact<br/><span>for field requests.</span></h2><p>Start with the service you need. Share the location and timing, and our team can confirm availability and provide a quote.</p></div><div className="service-detail-grid">{services.map(({ icon: Icon, name, short, text }, index) => <article key={name}><span className="service-detail-index">0{index + 1} / {short}</span><div className="service-card-icon"><Icon size={20}/></div><h3>{name}</h3><p>{text}</p><a className="text-link" href="/about#contact" onClick={navigate}>Ask about this service <ArrowRight size={14}/></a></article>)}</div></div></section>
    <section className="section service-assurance"><div className="container assurance-layout"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> WHAT CLIENTS CAN EXPECT</div><h2>Clear steps.<br/><span>Clear communication.</span></h2><p>We confirm the requested service and location, share the fee before scheduling, then coordinate field updates and office follow-up through one operational workflow.</p><a className="button button-neon" href="/about#contact" onClick={navigate}>Discuss a service request <ArrowRight size={15}/></a></div><div className="assurance-list"><article><span>01</span><div><strong>Quote before scheduling</strong><p>We confirm current pricing and availability with you before the job is planned.</p></div></article><article><span>02</span><div><strong>Instructions go to the crew</strong><p>Service details and work items are available to the assigned field team.</p></div></article><article><span>03</span><div><strong>Evidence stays connected</strong><p>Photos and updates are submitted with the service for office review.</p></div></article><article><span>04</span><div><strong>Follow-up from one office</strong><p>Our team checks the work record and communicates the next step.</p></div></article></div></div></section>
    <section className="section"><div className="container pricing-inline"><BadgeDollarSign size={25}/><div><strong>Looking for affordable service fees?</strong><p>We keep pricing cost-conscious and explain the quote up front. Fees vary by service and location.</p></div><a className="button button-neon" href="/about#contact" onClick={navigate}>Get a quote <ArrowRight size={15}/></a></div></section>
  </main>;
}

function AboutPage({ setPage }) {
  const [formState, setFormState] = useState('idle');
  function submitRequest(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const company = String(data.get('company') || '').trim();
    const service = String(data.get('service') || '').trim();
    const location = String(data.get('location') || '').trim();
    const message = String(data.get('message') || '').trim();
    if (!CONTACT_EMAIL) { setFormState('missing-email'); return; }
    const subject = encodeURIComponent(`relmm service quote request — ${service || 'Service inquiry'}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nCompany: ${company || 'Not provided'}\nService: ${service || 'Not specified'}\nLocation: ${location || 'Not provided'}\n\n${message}`);
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
    setFormState('sent');
  }
  return <main className="page-enter" key="about"><section className="about-hero-dark"><div className="container page-hero-grid"><div><div className="eyebrow neon-eyebrow"><span className="eyebrow-dot"/> ABOUT RELMM</div><h1>People in the field.<br/><span>Support in the office.</span></h1><p>relmm coordinates legal and property field services for organizations across the United States. Our aim is simple: clear requests, practical fees, and useful updates from the field.</p><div className="hero-actions"><a className="button button-neon" href="#contact">Request a quote <ArrowRight size={15}/></a><a className="button button-dark-outline" href="#faq">Read common questions <ArrowDown size={15}/></a></div></div><div className="about-visual"><img src="/images/hero-team.webp" alt="Relmm office and field team coordinating a client service"/><div className="about-float"><ShieldCheck size={19}/><span><strong>One coordinated workflow</strong><small>Request, field updates, office follow-up</small></span></div></div></div></section>
    <section className="section about-values"><div className="container about-value-grid"><article><span>01</span><h3>Clear requests</h3><p>We collect the service, property location, timing, and instructions needed to plan the work.</p></article><article><span>02</span><h3>Practical pricing</h3><p>We aim to keep fees low and explain the quote before the assignment is scheduled.</p></article><article><span>03</span><h3>Field visibility</h3><p>Our crew mobile app captures work updates and photos for the office to review.</p></article></div></section>
    <FAQSection setPage={setPage}/>
    <section className="section contact-section" id="contact"><div className="container contact-layout"><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-dot"/> REQUEST INFORMATION OR A QUOTE</div><h2>Tell us what you<br/><span>need handled.</span></h2><p>Include the service and property location. Our team can follow up with availability, timing, and a clear fee quote.</p><div className="contact-checks"><span><Check/>Service of process and property work</span><span><Check/>United States service focus</span><span><Check/>Low, clearly explained fees</span></div></div><form className="demo-form" onSubmit={submitRequest}><div className="form-heading"><strong>Request a service quote</strong><span>We’ll use these details to understand your request.</span></div><label>Your name<input required name="name" autoComplete="name" placeholder="Your name"/></label><label>Work email<input required type="email" name="email" autoComplete="email" placeholder="name@company.com"/></label><label>Company or organization<input name="company" placeholder="Organization name"/></label><label>Service needed<select name="service" defaultValue=""><option value="" disabled>Select a service</option>{services.map(item => <option key={item.name}>{item.name}</option>)}</select></label><label>Property city, state, or ZIP<input name="location" placeholder="City, state, ZIP code"/></label><label>Request details<textarea name="message" rows="3" placeholder="Timing, instructions, or questions…"/></label><button className="button button-neon form-submit" type="submit">Request a quote <ArrowRight size={16}/></button>{formState === 'missing-email' && <p className="form-note form-error">Set VITE_CONTACT_EMAIL before publishing to receive requests.</p>}{formState === 'sent' && <p className="form-note">Your email app should open with the request ready to send.</p>}</form></div></section></main>;
}

function App() {
  const [page, setPage] = useState(() => window.location.pathname.replace(/^\//, '').split('/')[0] || 'home');
  useEffect(() => { const onPop = () => setPage(window.location.pathname.replace(/^\//, '').split('/')[0] || 'home'); window.addEventListener('popstate', onPop); return () => window.removeEventListener('popstate', onPop); }, []);
  if (import.meta.env.VITE_UNDER_CONSTRUCTION) return <UnderConstructionPage/>;
  const validPage = ['services', 'about'].includes(page) ? page : 'home';
  return <div className="site-shell" id="top"><Header page={validPage} setPage={setPage}/>{validPage === 'services' ? <ServicesPage setPage={setPage}/> : validPage === 'about' ? <AboutPage setPage={setPage}/> : <HomePage setPage={setPage}/>}<Footer setPage={setPage}/></div>;
}

function UnderConstructionPage() {
  return <main className="construction-page">
    <div className="construction-glow construction-glow-one"/>
    <div className="construction-glow construction-glow-two"/>
    <div className="construction-grid"/>
    <div className="construction-content">
      <Brand/>
      <div className="construction-status"><span/> WEBSITE UPDATE IN PROGRESS</div>
      <div className="construction-orbit" aria-hidden="true"><div className="construction-orbit-ring"/><div className="construction-orbit-ring ring-two"/><div className="construction-orbit-core"><Workflow size={35}/></div><i className="orbit-point point-one"/><i className="orbit-point point-two"/><i className="orbit-point point-three"/></div>
      <p className="construction-kicker">A BETTER FIELD SERVICE EXPERIENCE</p>
      <h1>We’re getting<br/><span>things ready.</span></h1>
      <p className="construction-copy">relmm is making a few updates. Our team will be back shortly with clearer service information and a smoother way to connect with us.</p>
      {CONTACT_EMAIL && <div className="construction-contact">Need help now? <a href={`mailto:${CONTACT_EMAIL}`}>Contact our team <ArrowUpRight size={15}/></a></div>}
      <span className="construction-footnote">LEGAL & PROPERTY FIELD SERVICES · UNITED STATES</span>
    </div>
  </main>;
}

export default App;
