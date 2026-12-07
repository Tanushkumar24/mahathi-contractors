import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Plus, Minus, Check, Compass, ShieldCheck, MessageCircle } from 'lucide-react';
import HeroSection from '../components/home/HeroSection';
import MarqueeBanner from '../components/home/MarqueeBanner';
import FeaturedServices from '../components/home/FeaturedServices';
import ReviewsCarousel from '../components/home/ReviewsCarousel';
import CTASection from '../components/home/CTASection';
import SectionHeader from '../components/shared/SectionHeader';
import AnimatedCounter from '../components/shared/AnimatedCounter';
import SEO from '@/components/SEO';

const steps = [
  { title: 'A conversation, then a clear plan.', text: 'Tell us what you have in mind. We discuss your site, needs, budget, and priorities, then arrange a visit to understand the space.', detail: 'CONSULTATION & SITE VISIT' },
  { title: 'Designed around the way you live.', text: 'We work through the layout, materials, scope, and estimate together. Practical ventilation, family needs, and vastu preferences all have a place in the plan.', detail: 'PLANNING & ESTIMATION' },
  { title: 'Built with care, at every stage.', text: 'With personal site supervision and clear communication, our team brings the plan to life from structural work to the smallest finishing detail.', detail: 'CONSTRUCTION & EXECUTION' },
  { title: 'The finish is just the beginning.', text: 'We walk through the completed work with you, check the details, and help you settle into your renewed space.', detail: 'FINAL CHECKS & HANDOVER' },
];
const faqs = [
  { title: 'Where do you provide construction services?', text: 'We are based in Vijayawada and work across nearby areas in Andhra Pradesh. Contact us with your site location to confirm availability.' },
  { title: 'Can I book a visit before deciding?', text: 'Yes. Use the booking page to share your service, preferred date, and property address. Our team will contact you to confirm the visit.' },
  { title: 'Do you take on smaller renovation projects?', text: 'Yes. Alongside full construction, we handle interiors, renovation, painting, electrical work, plumbing, waterproofing, and maintenance. Tell us what your space needs.' },
];
function Process() {
  const [active, setActive] = useState(0);
  return <section className="studio-section process-section"><div className="site-container process-grid"><div><SectionHeader align="left" label="03 / HOW WE WORK" title={<>Great spaces.<br /><span className="muted-heading">A clear process.</span></>} description="You bring the idea. We bring the expertise, the planning, and the people to make it happen." /><Link to="/book" className="studio-button outline-button">Book your site visit <ArrowUpRight size={18} /></Link></div><div className="process-list">{steps.map((step,index) => <div key={step.title} className={`process-item ${active === index ? 'is-open' : ''}`}><button onClick={() => setActive(active === index ? -1 : index)} aria-expanded={active === index} aria-controls={`process-panel-${index}`}><span className="process-number">0{index+1}</span><span>{step.title}</span>{active === index ? <Minus size={19} /> : <Plus size={19} />}</button><AnimatePresence initial={false}>{active === index && <motion.div id={`process-panel-${index}`} initial={{ height:0, opacity:0 }} animate={{ height:'auto', opacity:1 }} exit={{ height:0, opacity:0 }} transition={{ duration:.3 }} className="process-panel"><p>{step.text}</p><span>{step.detail}</span></motion.div>}</AnimatePresence></div>)}</div></div></section>;
}
export default function Home() {
  return <div className="studio-home">
    <SEO title="Mahathi Building Contractors | Construction Company in Vijayawada" description="Construction, renovation, interiors and finishing works in Vijayawada. Thoughtful planning and personal supervision from Mahathi Building Contractors." canonical="https://mahathicontractors.in/" />
    <HeroSection />
    <MarqueeBanner />
    <FeaturedServices />
    <section className="studio-section studio-about"><div className="site-container about-composition"><motion.div initial={{ opacity:0, y:35 }} whileInView={{ opacity:1, y:0 }} viewport={{ once:true }} transition={{duration:.7}} className="about-image"><img src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1000&q=85" alt="Architectural structure illustrating careful construction planning" width="900" height="1100" loading="lazy" /><div className="about-image-label"><Compass size={28} strokeWidth={1} /><span>STRONG FOUNDATIONS.<br />THOUGHTFUL POSSIBILITIES.</span></div><span className="about-vertical">BUILT ON TRUST / SINCE 2020</span></motion.div><div className="about-copy"><SectionHeader align="left" label="02 / THE MAHATHI WAY" title={<>More than a building.<br /><span className="muted-heading">A promise kept.</span></>} /><p>Your home deserves a team that cares as much as you do. At Mahathi, we combine practical experience with a personal approach — creating spaces that feel right, work beautifully, and stand the test of time.</p><div className="founder-note"><span className="founder-monogram">SS</span><div><strong>Simhadri Sampath Kumar</strong><span>Founder & Sole Proprietor</span></div><ArrowUpRight size={20} /></div><div className="about-promises">{['Personal supervision, from start to finish','Clear estimates and open communication','Practical planning for everyday living'].map(item => <span key={item}><Check size={16} />{item}</span>)}</div><Link to="/about" className="text-link">Meet your building partner <ArrowUpRight size={17} /></Link></div></div></section>
    <section className="studio-stat-strip"><div className="site-container grid grid-cols-2 gap-8 md:grid-cols-4"><AnimatedCounter end={20} suffix="+" label="Years of founder experience" /><AnimatedCounter end={150} suffix="+" label="Completed services" /><div className="studio-static-stat"><ShieldCheck size={30} strokeWidth={1.2} /><span>Quality at every stage</span></div><div className="studio-static-stat"><MessageCircle size={30} strokeWidth={1.2} /><span>One team. Direct communication.</span></div></div></section>
    <Process />
    <section className="studio-section spaces-section"><div className="site-container"><div className="section-heading-row"><SectionHeader align="left" label="04 / SPACES WITH PURPOSE" title={<>Built for the way<br /><span className="muted-heading">you want to live.</span></>} /><Link to="/projects" className="text-link">Visit our project portfolio <ArrowUpRight size={18} /></Link></div><div className="spaces-grid">{[{title:'A home that feels like you.',category:'RESIDENTIAL DESIGN INSPIRATION',image:'photo-1600596542815-ffad4c1539a9'},{title:'Details worth coming home to.',category:'INTERIOR DESIGN INSPIRATION',image:'photo-1600210492486-724fe5c67fb0'}].map((space,index) => <motion.div key={space.title} initial={{opacity:0,y:30}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.7,delay:index*.12}}><Link to="/projects" className="space-card"><img src={`https://images.unsplash.com/${space.image}?auto=format&fit=crop&w=1100&q=85`} alt={space.title} loading="lazy" width="1000" height="780" /><div><span>{space.category}</span><h3>{space.title}</h3></div><span className="round-arrow"><ArrowUpRight size={23} /></span></Link></motion.div>)}</div></div></section>
    <ReviewsCarousel />
    <section className="studio-section faq-section"><div className="site-container process-grid"><SectionHeader align="left" label="A LITTLE CLARITY" title={<>Before we<br /><span className="muted-heading">break ground.</span></>} /><div>{faqs.map(faq => <details key={faq.title} className="studio-faq"><summary>{faq.title}<Plus size={17}/></summary><p>{faq.text}</p></details>)}</div></div></section>
    <CTASection />
  </div>;
}
