import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export default function PageIntro({ label, title, description }) {
  return <motion.div initial={{opacity:0,y:24}} animate={{opacity:1,y:0}} transition={{duration:.65}} className="studio-page-intro"><div className="page-breadcrumb"><Link to="/">Home</Link><span>/</span><span>{label}</span></div><div className="page-intro-main"><div><span className="eyebrow section-eyebrow"><span className="status-dot"/>{label}</span><h1>{title}</h1>{description && <p>{description}</p>}</div><Link to="/book" className="page-intro-link" aria-label="Book a site visit"><ArrowUpRight size={33} strokeWidth={1.2}/></Link></div><div className="page-intro-rule"><span>MAHATHI BUILDING CONTRACTORS</span><span>THOUGHTFULLY BUILT. SINCE 2020.</span></div></motion.div>;
}
