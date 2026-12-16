import { useEffect, useState } from 'react';
import './construction.css';
import {
  ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, BadgeDollarSign,
  Building2, Camera, Check, ChevronDown, Clock3, FileCheck2, FileText,
  Menu, MessageCircle, MapPin, Navigation, Receipt, Search, ShieldCheck,
  Smartphone, UsersRound, Workflow, X,
} from 'lucide-react';

const APP_URL = import.meta.env.VITE_APP_URL || 'https://platform.relmm.com';
const CONTACT_EMAIL = import.meta.env.VITE_CONTACT_EMAIL || '';

const heroSlides = [
  { image: '/images/hero-office.webp', alt: 'Legal operations manager reviewing a property service request', label: 'Clear coordination from the office', eyebrow: 'OFFICE COORDINATION' },
  { image: '/images/hero-field.webp', alt: 'Field professional checking service details at a property', label: 'Field updates, right where work happens', eyebrow: 'MOBILE FIELD WORK' },
  { image: '/images/hero-team.webp', alt: 'Office and field team reviewing a property assignment together', label: 'A connected team from request to follow-up', eyebrow: 'CLIENT SERVICE' },
];

const services = [
  { icon: FileText, name: 'Property case filing', short: 'Case details & documents', text: 'Create a property case record with its address, contacts, service needs, supporting documents, and instructions.' },
  { icon: Building2, name: 'Property setouts', short: 'Scheduled property work', text: 'Arrange setout services with defined timing, crew instructions, and a record of field activity.' },
  { icon: Camera, name: 'Property cleanouts', short: 'Trashout & site updates', text: 'Coordinate property cleanout work and keep submitted photos connected to the service for office review.' },
  { icon: Search, name: 'Location services', short: 'Field location requests', text: 'Organize location-related assignments and keep request details and follow-up together.' },
  { icon: MapPin, name: 'Property valuations', short: 'On-site property checks', text: 'Request property valuation work with a clear service record and supporting field information.' },
];

const faqs = [
  ['What is relmm?', 'relmm is the real estate arm of our firm. We coordinate property-related cases and field service work, with case details, service progress, and office follow-up kept together.'],
  ['How do I file a case?', 'Sign in to the relmm workspace and create a case with the property address, contact details, requested service, timing, and any helpful documents or instructions. If you need access, contact our team.'],
  ['What happens after I file a case?', 'Our office reviews the information, confirms the service scope and fee with you, and coordinates the next step. If field work is needed, the service assignment is connected to the case.'],
  ['How can I keep up with service work?', 'Sign in to the workspace to review case and assignment status, office messages, and field updates. Submitted photos and work notes stay attached to the relevant service record for authorized users.'],
  ['What property services can I request?', 'Ask us about property setouts, cleanouts, location services, valuations, and related field work. We will confirm service availability for your location before scheduling.'],
  ['How much do services cost?', 'We aim to keep fees straightforward and explain the quote before work is scheduled. Fees depend on the service and location. Contact us for current pricing.'],
  ['What can the field team do in the mobile app?', 'Assigned crew can review property and service details, update progress, message the office, and submit photos from the field.'],
  ['Where are services available?', 'Our service focus is the United States. Include the property address or ZIP code so we can check availability.'],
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
        <div className="mobile-nav-actions"><a className="nav-login" href={APP_URL}>Client sign in <ArrowUpRight size={14}/></a><a className="button button-neon" href={APP_URL}>File a case <ArrowRight size={15}/></a></div>
      </nav>
      <div className="nav-actions"><a className="nav-login" href={APP_URL}>Client sign in <ArrowUpRight size={14}/></a><a className="button button-neon" href={APP_URL}>File a case <ArrowRight size={15}/></a></div>
      <button className="menu-toggle menu-toggle-dark" aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X/> : <Menu/>}</button>
    </div></header>
  </>;
}

function Footer({ setPage }) {
  const navigate = routeClick(setPage);
  return <footer className="site-footer"><div className="container footer-main">
    <div><Brand light onNavigate={navigate}/><p>The real estate arm of our firm.<br/>Case details and service work, connected.</p></div>
    <div className="footer-column"><strong>Services</strong><a href="/services" onClick={navigate}>Explore services</a><a href="/#mobile-app" onClick={navigate}>Mobile app</a><a href="/#pricing" onClick={navigate}>Fees & quotes</a></div>
    <div className="footer-column"><strong>Get in touch</strong><a href="/about#contact" onClick={navigate}>Request a quote</a><a href="/about#faq" onClick={navigate}>FAQs</a><a href={APP_URL}>Client sign in <ArrowUpRight size={13}/></a><a href="/privacy">Privacy policy</a></div>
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
        <div className="neon-copy"><div className="eyebrow neon-eyebrow"><span className="eyebrow-dot"/> REAL ESTATE SERVICES, CONNECTED</div>
          <h1><span>Property work,</span><br/>clearly tracked.</h1>
          <p>relmm is the real estate arm of our firm. File property cases, coordinate field service, and keep up with progress in one connected workspace—with <strong>clear fees before work begins.</strong></p>
          <div className="hero-actions"><a className="button button-neon button-large" href={APP_URL}>File or track a case <ArrowRight size={17}/></a><a className="button button-dark-outline button-large" href="/services" onClick={navigate}>Explore our services <ArrowUpRight size={16}/></a></div>
          <div className="fee-micro"><BadgeDollarSign size={16}/><span>Clear quote before scheduling</span><i/>United States service focus</div>
          <div className="hero-value-row"><div><span className="hero-value-icon"><FileCheck2 size={15}/></span><p><strong>Case details</strong><small>Organized in one record</small></p></div><div><span className="hero-value-icon"><Smartphone size={15}/></span><p><strong>Service progress</strong><small>Updates from the field</small></p></div></div>
        </div>
        <div className="neon-showcase">
          <img className="neon-grid-art" src="/images/neon-grid.svg" alt="" aria-hidden="true"/>
          <div className="showcase-photo" key={current.image}><img src={current.image} alt={current.alt}/><div className="showcase-shade"/><div className="showcase-caption"><span>{current.eyebrow}</span><strong>{current.label}</strong></div><span className="showcase-status"><i/>Service coordination</span></div>
          <div className="showcase-controls"><div className="slider-dots" aria-label="Choose hero image">{heroSlides.map((item, index) => <button key={item.eyebrow} aria-label={`Show image ${index + 1}`} aria-current={slide === index} onClick={() => setSlide(index)}/>)}</div><span className="slider-count">0{slide + 1}<i/>0{heroSlides.length}</span><div className="slider-arrows"><button aria-label="Previous image" onClick={() => move(-1)}><ArrowLeft size={16}/></button><button aria-label="Next image" onClick={() => move(1)}><ArrowRight size={16}/></button></div></div>
        </div>
      </div>
      <div className="container neon-hero-bottom"><span>LEGAL SUPPORT</span><i/><span>PROPERTY SERVICES</span><i/><span>FIELD UPDATES</span><i/><span>CLIENT FOLLOW-THROUGH</span></div>
    </section>

    <section className="client-intro section"><div className="container intro-grid"><div><div className="eyebrow"><span className="eyebrow-dot"/> THE REAL ESTATE ARM OF OUR FIRM</div><h2>File the case.<br/><span>Follow the service.</span></h2></div><div><p>relmm brings property case information and related field work into one clear process. Submit the property details, let our team coordinate the service, then return to the workspace to follow status, messages, and submitted updates.</p><a className="text-link" href="#case-workflow">See how it works <ArrowRight size={16}/></a></div></div></section>

    <section className="section services-home" id="services"><div className="container"><div className="section-heading heading-split"><div><div className="eyebrow"><span className="eyebrow-dot"/> PROPERTY & FIELD SERVICES</div><h2>Field work for<br/><span>real properties.</span></h2></div><div><p>From setouts and cleanouts to valuations and location services, we coordinate the field work connected to each case.</p><a className="text-link" href="/services" onClick={navigate}>See all service details <ArrowRight size={16}/></a></div></div><div className="service-card-grid">{services.map(({ icon: Icon, name, short, text }, index) => <article className="service-card" key={name}><span className="service-card-number">0{index + 1}</span><div className="service-card-icon"><Icon size={20}/></div><small>{short}</small><h3>{name}</h3><p>{text}</p><a href={APP_URL} aria-label={`File a case for ${name}`}><ArrowUpRight size={17}/></a></article>)}</div></div></section>

    <section className="section case-workflow-section" id="case-workflow"><div className="container"><div className="section-heading heading-split"><div><div className="eyebrow"><span className="eyebrow-dot"/> CASE TO SERVICE, STEP BY STEP</div><h2>One clear record<br/><span>from request to follow-up.</span></h2></div><div><p>Keep the property, case, and field service connected so your team can see what has been requested and what happens next.</p><a className="text-link" href={APP_URL}>Open the relmm workspace <ArrowUpRight size={15}/></a></div></div><div className="case-workflow-grid"><article><span className="case-step-icon"><FileText size={19}/></span><small>01 · START WITH THE CASE</small><h3>File the property details</h3><p>Add the address, contact information, service needed, timing, and useful documents or instructions to the case record.</p></article><article><span className="case-step-icon"><Workflow size={19}/></span><small>02 · COORDINATE THE SERVICE</small><h3>Let the office organize the work</h3><p>Our team reviews the request, confirms scope and fees, and coordinates a field assignment when service is ready to schedule.</p></article><article><span className="case-step-icon"><Smartphone size={19}/></span><small>03 · KEEP UP WITH PROGRESS</small><h3>Follow updates in the workspace</h3><p>Return to the case to check service status, office messages, and submitted field photos or notes, based on your account access.</p></article></div><div className="case-workflow-action"><span>Already have access to relmm?</span><a className="button button-neon" href={APP_URL}>Sign in to file or follow a case <ArrowRight size={15}/></a></div></div></section>

    <section className="section pricing-section" id="pricing"><div className="container pricing-panel"><div className="pricing-copy"><div className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> FAIR, STRAIGHTFORWARD PRICING</div><h2>Low fees.<br/><span>Clear from the start.</span></h2><p>We know every job has a budget. relmm keeps fees cost-conscious and makes the quote clear before work begins. Pricing depends on the service and location—contact us for current rates.</p><a className="button button-neon button-large" href="/about#contact" onClick={navigate}>Get a clear quote <ArrowRight size={16}/></a><small>We’ll confirm scope, availability, and fees with you before the assignment is scheduled.</small></div><div className="pricing-points"><article><span><BadgeDollarSign/></span><div><strong>Low, practical fees</strong><p>Request only the service you need. We’ll explain the cost before proceeding.</p></div></article><article><span><FileCheck2/></span><div><strong>No confusing rate table</strong><p>Get a quote based on the service and property location you provide.</p></div></article><article><span><MessageCircle/></span><div><strong>Talk to a real team</strong><p>Ask questions about the service, timing, and expected follow-up.</p></div></article></div></div></section>


    <section className="section mobile-app-section" id="mobile-app"><div className="container mobile-app-layout"><div className="mobile-photo"><img src="/images/hero-field.webp" alt="Field crew member using a phone at a property"/><div className="mobile-photo-label"><Smartphone/><span>relmm crew app<br/><small>Instructions, updates, and evidence in the field</small></span></div></div><div className="mobile-app-copy"><div className="eyebrow"><span className="eyebrow-dot"/> FIELD WORK, CONNECTED</div><h2>Mobile tools that help<br/><span>work stay on track.</span></h2><p>The relmm mobile app gives assigned crew a practical place to see what to do and report what happened. The office can review updates without piecing together separate messages and photo threads.</p><div className="mobile-feature-list"><article><span><FileText/></span><div><strong>Open the right job details</strong><p>Check the assigned service, property information, instructions, and work items.</p></div></article><article><span><Camera/></span><div><strong>Submit photos with confidence</strong><p>Capture or choose images, follow upload progress, and see what was submitted.</p></div></article><article><span><MessageCircle/></span><div><strong>Keep the office in the loop</strong><p>Send assignment messages and see assessment review status and feedback.</p></div></article><article><span><Clock3/></span><div><strong>Use time and route tools</strong><p>Clock and attendance tools stay close to assigned work; GPS sharing is optional and permission-based.</p></div></article></div><a className="text-link" href="/services" onClick={navigate}>See how service requests work <ArrowRight size={16}/></a></div></div></section>

    <FAQSection setPage={setPage} compact/>
    <section className="home-cta"><div className="container home-cta-inner"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> READY TO GET STARTED?</div><h2>File a case or check<br/>on service work.</h2></div><a className="button button-neon" href={APP_URL}>Open relmm workspace <ArrowRight size={16}/></a></div></section>
  </main>;
}

function ServicesPage({ setPage }) {
  const navigate = routeClick(setPage);
  return <main className="page-enter" key="services"><section className="service-page-hero"><div className="container page-hero-grid"><div><div className="eyebrow neon-eyebrow"><span className="eyebrow-dot"/> RELMM REAL ESTATE SERVICES</div><h1>Property cases<br/><span>with clear follow-through.</span></h1><p>File property case details, request field services, and keep up with progress through the relmm workspace. Our team confirms scope and fees before scheduling.</p><a className="button button-neon button-large" href={APP_URL}>File or track a case <ArrowRight size={16}/></a></div><div className="service-hero-image"><img src="/images/hero-team.webp" alt="Office and field colleagues coordinating a service request"/><span>FILE · COORDINATE · FOLLOW UP</span></div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div className="eyebrow"><span className="eyebrow-dot"/> PROPERTY & FIELD SERVICES</div><h2>Work connected<br/><span>to the case record.</span></h2><p>Choose a service when filing a case or contact our team. Availability and fees are confirmed for the property location before work is scheduled.</p></div><div className="service-detail-grid">{services.map(({ icon: Icon, name, short, text }, index) => <article key={name}><span className="service-detail-index">0{index + 1} / {short}</span><div className="service-card-icon"><Icon size={20}/></div><h3>{name}</h3><p>{text}</p><a className="text-link" href={APP_URL}>File or follow a case <ArrowRight size={14}/></a></article>)}</div></div></section>
    <section className="section service-assurance"><div className="container assurance-layout"><div><div className="eyebrow eyebrow-light"><span className="eyebrow-dot"/> CASE AND SERVICE VISIBILITY</div><h2>Know what was filed.<br/><span>See what happens next.</span></h2><p>Case details and service assignments stay connected, giving your authorized team a consistent place to follow progress and office communication.</p><a className="button button-neon" href={APP_URL}>Open the relmm workspace <ArrowUpRight size={15}/></a></div><div className="assurance-list"><article><span>01</span><div><strong>Case details in one place</strong><p>Keep the property address, contacts, files, and service needs together.</p></div></article><article><span>02</span><div><strong>Service status you can follow</strong><p>See assignment progress and the next recorded step in the workspace.</p></div></article><article><span>03</span><div><strong>Field updates attached</strong><p>Submitted photos, notes, and messages are linked to the related service.</p></div></article><article><span>04</span><div><strong>Clear office follow-up</strong><p>Return to the case record for messages and review information.</p></div></article></div></div></section>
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
  return <main className="page-enter" key="about"><section className="about-hero-dark"><div className="container page-hero-grid"><div><div className="eyebrow neon-eyebrow"><span className="eyebrow-dot"/> ABOUT RELMM</div><h1>The real estate arm<br/><span>of our firm.</span></h1><p>relmm helps organize property-related cases and the service work connected to them. File the details, coordinate field work with our office, and keep up with updates through the workspace.</p><div className="hero-actions"><a className="button button-neon" href={APP_URL}>File or track a case <ArrowRight size={15}/></a><a className="button button-dark-outline" href="#faq">Read common questions <ArrowDown size={15}/></a></div></div><div className="about-visual"><img src="/images/hero-team.webp" alt="Relmm office and field team coordinating a client service"/><div className="about-float"><ShieldCheck size={19}/><span><strong>One connected record</strong><small>Case details, service updates, follow-up</small></span></div></div></div></section>
    <section className="section about-values"><div className="container about-value-grid"><article><span>01</span><h3>Start with the case</h3><p>Record the property address, key contacts, requested service, and relevant instructions or files.</p></article><article><span>02</span><h3>Know the fee</h3><p>Our team confirms the service scope and quote before scheduling field work.</p></article><article><span>03</span><h3>Keep up with service</h3><p>Follow assignment progress, office messages, and submitted field updates in the workspace.</p></article></div></section>
    <FAQSection setPage={setPage}/>
    <section className="section contact-section" id="contact"><div className="container contact-layout"><div className="contact-copy"><div className="eyebrow"><span className="eyebrow-dot"/> QUESTIONS ABOUT A CASE OR SERVICE</div><h2>Let’s get the<br/><span>property work moving.</span></h2><p>Send us the property location and a short description. We can help you start a case, understand the next step, or get a service quote.</p><div className="contact-checks"><span><Check/>Property case and service questions</span><span><Check/>United States service focus</span><span><Check/>Clear quote before scheduling</span></div><a className="button button-neon" href={APP_URL}>Already have access? Sign in <ArrowUpRight size={15}/></a></div><form className="demo-form" onSubmit={submitRequest}><div className="form-heading"><strong>Ask about a case or service</strong><span>Share enough detail for our team to direct your request.</span></div><label>Your name<input required name="name" autoComplete="name" placeholder="Your name"/></label><label>Work email<input required type="email" name="email" autoComplete="email" placeholder="name@company.com"/></label><label>Company or organization<input name="company" placeholder="Organization name"/></label><label>What do you need?<select name="service" defaultValue=""><option value="" disabled>Select an option</option><option>File a property case</option><option>Follow up on a case</option>{services.map(item => <option key={item.name}>{item.name}</option>)}</select></label><label>Property city, state, or ZIP<input name="location" placeholder="City, state, ZIP code"/></label><label>Request details<textarea name="message" rows="3" placeholder="Case reference, timing, instructions, or question…"/></label><button className="button button-neon form-submit" type="submit">Send inquiry <ArrowRight size={16}/></button>{formState === 'missing-email' && <p className="form-note form-error">Set VITE_CONTACT_EMAIL before publishing to receive requests.</p>}{formState === 'sent' && <p className="form-note">Your email app should open with the request ready to send.</p>}</form></div></section></main>;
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
