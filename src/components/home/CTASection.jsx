import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight, Phone } from 'lucide-react';
export default function CTASection() {
  return (
    <section className="studio-section cta-section"><div className="site-container"><motion.div initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="studio-cta"><div className="cta-grid" aria-hidden="true" /><div className="relative"><span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span><h2>Have a space<br />in mind<span>?</span></h2><p>Let’s turn your ideas into a place you love.<br />Start with a conversation. We’ll take it from there.</p><div className="hero-actions"><Link className="studio-button dark-button" to="/contact">Tell us about your project <ArrowUpRight size={19} /></Link><a href="tel:+918688074469" className="cta-call"><Phone size={17} /> +91 86880 74469</a></div></div><span className="cta-large-arrow" aria-hidden="true">↗</span></motion.div></div></section>
  );
}
