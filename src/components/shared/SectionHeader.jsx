import React from 'react';
import { motion } from 'framer-motion';
export default function SectionHeader({ label, title, description, align = 'center' }) {
  return <motion.div initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .6 }} className={`section-header mb-12 ${align === 'center' ? 'text-center' : 'text-left'}`}>{label && <span className="eyebrow section-eyebrow"><span />{label}</span>}<h2 className="section-title">{title}</h2>{description && <p className={`section-description ${align === 'center' ? 'mx-auto' : ''}`}>{description}</p>}</motion.div>;
}
