import { Outlet, Navigate } from 'react-router-dom';
import { useAppStore } from '../store/useAppStore';
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';



export function AuthLayout() {
  const { currentUser } = useAppStore();
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    let lastTime = 0;

    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });

      // Throttle particle generation for smooth continuous path
      const now = Date.now();
      if (now - lastTime > 20) {
        lastTime = now;
        
        // Prevent stars from spawning if hovering over the main form panel
        if ((e.target as Element).closest('.glass-panel')) {
          return;
        }

        const particle = document.createElement("div");
        particle.innerText = '★'; // Only stars
        particle.className = "pointer-events-none fixed z-20 font-bold";
        
        // Only Purple/Violet
        particle.style.color = '#7c6ff7';
        particle.style.fontSize = `${Math.random() * 8 + 10}px`;
        
        // EXACT alignment to the cursor without jitter so they can draw shapes
        particle.style.left = `${e.clientX}px`;
        particle.style.top = `${e.clientY}px`;
        particle.style.transform = 'translate(-50%, -50%)';
        particle.style.opacity = '1';
        particle.style.transition = 'opacity 1.2s ease-out, transform 1.2s ease-out';
        
        document.body.appendChild(particle);

        // Animate particle floating slightly but surviving 1.2 seconds
        requestAnimationFrame(() => {
          particle.style.transform = `translate(-50%, -${Math.random() * 20 + 20}px) scale(0.5)`;
          particle.style.opacity = '0';
        });

        // Cleanup after exactly 1.2s to match the draw duration requirement
        setTimeout(() => {
          if (document.body.contains(particle)) {
            document.body.removeChild(particle);
          }
        }, 1200);
      }
    };
    
    window.addEventListener('mousemove', updateMousePosition);
    return () => window.removeEventListener('mousemove', updateMousePosition);
  }, []);

  if (currentUser) {
    return <Navigate to="/" replace />;
  }

  // Calculate parallax offsets to create a 3D effect
  const parallaxX = (mousePosition.x / window.innerWidth) * 100 - 50;
  const parallaxY = (mousePosition.y / window.innerHeight) * 100 - 50;

  return (
    <div className="min-h-screen bg-brand-main relative flex items-center justify-center p-4 overflow-hidden">
      {/* Background 3D Cursor tracking decoration */}
      <div className="absolute inset-0 pointer-events-none">
        
        {/* Directly follows cursor with smooth spring - Dimmed Down */}
        <motion.div 
          animate={{ 
            x: mousePosition.x - 250, 
            y: mousePosition.y - 250 
          }}
          transition={{ type: "spring", damping: 40, stiffness: 80, mass: 0.5 }}
          className="absolute top-0 left-0 w-[500px] h-[500px] rounded-full bg-gradient-to-tr from-brand-violet/10 to-brand-teal/5 blur-[120px] opacity-30" 
        />
        
        {/* Moves in parallax (opposite/slower) to create depth */}
        <motion.div 
          animate={{ 
            x: parallaxX * -2, 
            y: parallaxY * -2 
          }}
          transition={{ type: "spring", damping: 30, stiffness: 40 }}
          className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] rounded-full bg-brand-teal/10 blur-[150px] opacity-50" 
        />

        {/* Global ambient glow */}
        <div className="absolute top-[-20%] left-[20%] w-[800px] h-[400px] rounded-full bg-brand-rose/5 blur-[120px]" />
      </div>
      
      <motion.div 
        initial={{ scale: 0.95, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="relative z-10 w-full max-w-md perspective-1000"
      >
        <Outlet />
      </motion.div>
    </div>
  );
}
