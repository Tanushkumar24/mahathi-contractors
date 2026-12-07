import React from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';
export default function FloatingButtons() {
  return <div className="floating-contact"><motion.a href="tel:+918688074469" aria-label="Call Mahathi Contractors" title="Call us" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.6}} whileHover={{y:-4}} whileTap={{scale:.95}}><Phone size={19}/></motion.a><motion.a href="https://wa.me/918688074469" aria-label="Chat on WhatsApp" title="WhatsApp us" target="_blank" rel="noopener noreferrer" initial={{opacity:0,y:15}} animate={{opacity:1,y:0}} transition={{delay:.7}} whileHover={{y:-4}} whileTap={{scale:.95}}><MessageCircle size={20}/></motion.a></div>;
}
