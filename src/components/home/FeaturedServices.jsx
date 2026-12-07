import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Home, Paintbrush, Droplets, Zap, Sofa, Hammer } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';

const services = [
  { name: 'Construction', icon: Home, desc: 'From the first foundation to your final handover. Homes and commercial spaces, built with purpose.', items: 'Residential · Commercial · Villas', image: 'photo-1600585154340-be6161a56a0c' },
  { name: 'Interiors & renovation', icon: Sofa, desc: 'Give your space a new perspective. Thoughtful layouts, practical details, and finishes that feel like you.', items: 'Interiors · Renovation · Modular kitchens', image: 'photo-1600210492486-724fe5c67fb0' },
  { name: 'Civil & finishing works', icon: Hammer, desc: 'The details make the difference. Skilled execution for the structure and every surface within it.', items: 'Civil works · Painting · Flooring', image: 'photo-1503387762-592deb58ef4e' },
];
export default function FeaturedServices() {
  return (
    <section id="services" className="studio-section services-section">
      <div className="site-container">
        <div className="section-heading-row"><SectionHeader align="left" label="01 / WHAT WE DO" title={<>One partner.<br /><span className="muted-heading">Every possibility.</span></>} description="Complete construction and home improvement, with care at every stage." /><Link to="/services" className="text-link">All our services <ArrowUpRight size={17} /></Link></div>
        <div className="service-editorial-grid">{services.map((service, index) => <motion.div key={service.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ duration: .6, delay: index * .1 }} className="editorial-service"><Link to="/services" className="service-image-link" aria-label={`Explore ${service.name}`}><img src={`https://images.unsplash.com/${service.image}?auto=format&fit=crop&w=700&q=80`} alt={`${service.name} design inspiration`} loading="lazy" width="700" height="560" /><span className="service-number">0{index + 1}</span><span className="service-arrow"><ArrowUpRight size={22} /></span></Link><div className="service-editorial-copy"><service.icon size={22} strokeWidth={1.4} /><h3><Link to="/services">{service.name}</Link></h3><p>{service.desc}</p><span>{service.items}</span></div></motion.div>)}</div>
        <div className="specialist-strip"><span>THE FINISHING TOUCHES</span>{[{ icon: Paintbrush, label:'Painting' },{ icon:Droplets, label:'Waterproofing' },{ icon:Zap, label:'Electrical & plumbing' }].map(({icon:Icon,label}) => <Link key={label} to="/services"><Icon size={17} />{label}<ArrowUpRight size={14} /></Link>)}</div>
      </div>
    </section>
  );
}
