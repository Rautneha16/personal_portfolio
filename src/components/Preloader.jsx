import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MagicRings from './MagicRings';
import Image from 'next/image';
import logoImage from './images/img-logo.png';

const Preloader = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time (e.g., waiting for assets)
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'var(--bg-primary)',
            zIndex: 999999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexDirection: 'column',
          }}
        >
          <div style={{ position: 'relative', width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <div style={{ position: 'absolute', inset: 0 }}>
              <MagicRings
                color="var(--accent-primary)"
                colorTwo="var(--accent-secondary)"
                ringCount={5}
                speed={1.5}
                baseRadius={0.25}
                radiusStep={0.08}
              />
            </div>
            <div style={{ position: 'relative', zIndex: 10, width: '280px', height: '280px' }}>
              <Image src={logoImage} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'contain' }} priority />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
