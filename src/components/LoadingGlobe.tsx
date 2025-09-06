import React from 'react';
import { motion } from 'motion/react';

export default function LoadingGlobe() {
  return (
    <div className="flex items-center justify-center py-8">
      <motion.div
        className="relative"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        exit={{ scale: 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Globe container */}
        <div className="w-16 h-16 relative">
          {/* Globe base */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-br from-primary/80 to-primary rounded-full shadow-lg"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Globe lines */}
          <motion.div
            className="absolute inset-0"
            animate={{ rotate: 360 }}
            transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
          >
            {/* Latitude lines */}
            {[...Array(3)].map((_, i) => (
              <div
                key={`lat-${i}`}
                className="absolute w-full h-px bg-primary-foreground/30"
                style={{ top: `${25 + i * 25}%` }}
              />
            ))}
            
            {/* Longitude lines */}
            {[...Array(4)].map((_, i) => (
              <div
                key={`lng-${i}`}
                className="absolute h-full w-px bg-primary-foreground/30 rounded-full"
                style={{ 
                  left: `${20 + i * 20}%`,
                  transform: `scaleX(${Math.sin((i * Math.PI) / 3) + 0.5})`,
                }}
              />
            ))}
          </motion.div>
          
          {/* Connection points */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-primary-foreground rounded-full"
              style={{
                left: `${15 + Math.random() * 70}%`,
                top: `${15 + Math.random() * 70}%`,
              }}
              animate={{
                scale: [0.5, 1.2, 0.5],
                opacity: [0.5, 1, 0.5],
                rotate: 360,
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
        
        {/* Glow effect */}
        <div className="absolute -inset-2 bg-primary/30 rounded-full blur-md" />
      </motion.div>
      
      {/* Loading text */}
      <motion.p
        className="ml-4 text-muted-foreground text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Loading new posts...
      </motion.p>
    </div>
  );
}