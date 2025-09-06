import React from 'react';
import { motion } from 'motion/react';

export default function EntranceScreen() {
  return (
    <div className="w-full h-screen bg-gradient-to-br from-purple-600 to-purple-800 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Main Content - Perfectly centered */}
      <motion.div
        className="text-center"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* App Name - Centered */}
        <motion.h1 
          className="text-6xl text-white mb-8 tracking-wider"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          SKILL SWAP
        </motion.h1>

        {/* Small Rotating Globe - Centered under text */}
        <motion.div
          className="mx-auto"
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.8, duration: 0.6 }}
        >
          <motion.div
            className="w-16 h-16 relative"
            animate={{ rotate: 360 }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            {/* Globe base */}
            <div className="absolute inset-0 bg-gradient-to-br from-purple-200 to-purple-400 rounded-full shadow-2xl" />
            
            {/* Globe lines */}
            <div className="absolute inset-0">
              {/* Latitude lines */}
              {[...Array(3)].map((_, i) => (
                <div
                  key={`lat-${i}`}
                  className="absolute w-full h-px bg-white/50"
                  style={{ top: `${25 + i * 25}%` }}
                />
              ))}
              
              {/* Longitude lines */}
              {[...Array(4)].map((_, i) => (
                <div
                  key={`lng-${i}`}
                  className="absolute h-full w-px bg-white/50 rounded-full"
                  style={{ 
                    left: `${20 + i * 20}%`,
                    transform: `scaleX(${Math.sin((i * Math.PI) / 3) + 0.5})`,
                  }}
                />
              ))}
            </div>
            
            {/* Connection points */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1.5 h-1.5 bg-white rounded-full"
                style={{
                  left: `${20 + Math.random() * 60}%`,
                  top: `${20 + Math.random() * 60}%`,
                }}
                animate={{
                  scale: [0.5, 1.2, 0.5],
                  opacity: [0.6, 1, 0.6],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.3,
                }}
              />
            ))}
          </motion.div>
          
          {/* Glow effect */}
          <div className="absolute inset-0 bg-purple-200/30 rounded-full blur-xl" />
        </motion.div>
      </motion.div>
    </div>
  );
}