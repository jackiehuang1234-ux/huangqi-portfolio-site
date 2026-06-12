import { motion, useReducedMotion } from 'framer-motion';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

type Props = {
  children: ReactNode;
  delay?: number;
};

export default function ScrollReveal({ children, delay = 0 }: Props) {
  const reduceMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 768px)');
    const update = () => setIsMobile(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: isMobile ? 20 : 32, rotate: isMobile ? 0 : -0.45 }}
      transition={{ delay, duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
      viewport={{ amount: 0.16, once: true }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0, rotate: 0 }}
    >
      {children}
    </motion.div>
  );
}
