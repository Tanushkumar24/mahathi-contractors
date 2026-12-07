import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowDown, MapPin, Phone, MoveUpRight } from 'lucide-react';

export default function HeroSection() {
  const reduced = useReducedMotion();
  const entrance = (delay = 0) => ({ initial: { opacity: 0, y: reduced ? 0 : 28 }, animate: { opacity: 1, y: 0 }, transition: { duration: .8, delay, ease: [.22, 1, .36, 1] } });
  return (
    <section className="studio-hero">
      <div className="hero-grid" aria-hidden="true" />
      <div className="site-container hero-composition">
        <div className="hero-copy">
          <motion.div {...entrance(.05)} className="eyebrow"><span className="status-dot" /> VIJAYAWADA, ANDHRA PRADESH</motion.div>
          <motion.h1 {...entrance(.15)}>Your vision.<br />Our craft.<br /><span className="outlined-word">Built to last.</span></motion.h1>
          <motion.p {...entrance(.25)} className="hero-description">Exceptional spaces begin with a strong foundation. We bring your home, workspace, and next chapter to life — from the ground up.</motion.p>
          <motion.div {...entrance(.35)} className="hero-actions"><Link to="/contact" className="studio-button">Let’s build together <ArrowUpRight size={19} /></Link><Link to="/projects" className="text-link">Explore our work <ArrowUpRight size={17} /></Link></motion.div>
          <motion.div {...entrance(.45)} className="hero-signature"><span className="signature-line" /><span>Thoughtful planning. Honest execution.</span></motion.div>
        </div>
        <motion.div {...entrance(.25)} className="hero-photo-wrap">
          <div className="hero-photo"><img src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=85" alt="Modern residential architecture with landscaped outdoor space" width="1000" height="1200" fetchPriority="high" /><div className="hero-photo-shade" /><span className="image-note">DESIGN INSPIRATION / RESIDENTIAL</span><Link to="/projects" className="hero-photo-caption"><span>A better way<br />to build a home.</span><span className="round-arrow"><MoveUpRight size={25} /></span></Link></div>
          <div className="hero-image-index"><span>01 / THE POSSIBILITIES</span><span>MAHATHI — EST. 2020</span></div>
          <motion.div className="experience-stamp" initial={{ opacity: 0, scale: .8 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: reduced ? 0 : .65, duration: .6 }}><span>EXPERIENCE THAT MATTERS</span><strong>20<span>+</span></strong><span>YEARS OF FOUNDER EXPERIENCE</span></motion.div>
        </motion.div>
      </div>
      <motion.div {...entrance(.55)} className="site-container hero-bottom"><a href="#services" className="scroll-prompt"><ArrowDown size={15} /><span>SCROLL TO DISCOVER</span></a><a href="tel:+918688074469" className="hero-phone"><Phone size={14} /> +91 86880 74469</a><span className="hero-bottom-location"><MapPin size={14} /> Local expertise. Lasting spaces.</span></motion.div>
    </section>
  );
}
