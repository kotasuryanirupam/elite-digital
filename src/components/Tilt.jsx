import React, { useRef, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function Tilt({ children, className = '' }) {
  const ref = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const springConfig = { damping: 30, stiffness: 200, mass: 0.5 };
  const rotateX = useSpring(0, springConfig);
  const rotateY = useSpring(0, springConfig);
  const translateZ = useSpring(0, springConfig);

  const handleMouseMove = (e) => {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const x = e.clientX - left;
    const y = e.clientY - top;

    setCoords({ x, y });

    // Calculate rotation limits (-12deg to +12deg)
    const rX = ((y - height / 2) / height) * -12;
    const rY = ((x - width / 2) / width) * 12;

    rotateX.set(rX);
    rotateY.set(rY);
    translateZ.set(20);

    // Set custom CSS variables for mouse radial glows in index.css
    ref.current.style.setProperty('--mouse-x', `${x}px`);
    ref.current.style.setProperty('--mouse-y', `${y}px`);
  };

  const handleMouseLeave = () => {
    rotateX.set(0);
    rotateY.set(0);
    translateZ.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
        perspective: '1000px',
      }}
      whileHover={{ y: -8 }}
      className={`tilt-card ${className}`}
    >
      {/* We inject the coordinates so nested components can do parallax if wanted */}
      <div 
        style={{ transform: 'translateZ(20px)', transformStyle: 'preserve-3d' }}
        className="w-full h-full"
      >
        {children}
      </div>
    </motion.div>
  );
}
