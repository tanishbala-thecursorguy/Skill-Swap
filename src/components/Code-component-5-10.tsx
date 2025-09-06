import React from 'react';
import { motion } from 'motion/react';

export default function EntranceScreen() {
  return (
    <div className="size-full bg-black flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-purple-800/20" />
      
      {/* Animated stars */}
      <div className="absolute inset-0">
        {[...Array(50)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scale: [0.8, 1.2, 0.8],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      {/* 3D Globe Animation */}
      <motion.div
        className="relative z-10 mb-8"
        initial={{ scale: 0, rotate: 0 }}
        animate={{ scale: 1, rotate: 360 }}
        transition={{ 
          duration: 2,
          rotate: {
            duration: 3,
            repeat: Infinity,
            ease: "linear"
          }
        }}
      >
        <div className="w-32 h-32 rounded-full relative overflow-hidden">
          {/* Globe base */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/80 to-purple-800 rounded-full shadow-2xl" />
          
          {/* Globe lines */}
          <div className="absolute inset-0">
            {/* Latitude lines */}
            {[...Array(4)].map((_, i) => (
              <motion.div
                key={`lat-${i}`}
                className="absolute w-full h-px bg-white/30"
                style={{ top: `${25 + i * 16.67}%` }}
                animate={{
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.2,
                }}
              />
            ))}
            
            {/* Longitude lines */}
            {[...Array(6)].map((_, i) => (
              <motion.div
                key={`lng-${i}`}
                className="absolute h-full w-px bg-white/30 rounded-full"
                style={{ 
                  left: `${16.67 + i * 16.67}%`,
                  transform: `scaleX(${Math.sin((i * Math.PI) / 5) + 0.5})`,
                }}
                animate={{
                  opacity: [0.2, 0.6, 0.2],
                }}
                transition={{
                  duration: 1.5,
                  repeat: Infinity,
                  delay: i * 0.1,
                }}
              />
            ))}
          </div>
          
          {/* Connection points */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-purple-400 rounded-full"
              style={{
                left: `${20 + Math.random() * 60}%`,
                top: `${20 + Math.random() * 60}%`,
              }}
              animate={{
                scale: [0.5, 1.5, 0.5],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
        
        {/* Globe glow effect */}
        <div className="absolute -inset-4 bg-purple-600/30 rounded-full blur-xl" />
      </motion.div>

      {/* Logo and text */}
      <motion.div
        className="text-center z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 1 }}
      >
        <motion.h1 
          className="text-4xl text-purple-400 mb-2 tracking-wider"
          animate={{ 
            textShadow: [
              '0 0 10px #9B5DE5',
              '0 0 20px #9B5DE5',
              '0 0 10px #9B5DE5'
            ]
          }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          Skill-Swap
        </motion.h1>
        <motion.p
          className="text-gray-300 text-lg"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          Global University of Knowledge Exchange
        </motion.p>
      </motion.div>

      {/* Loading indicator */}
      <motion.div
        className="absolute bottom-20 flex space-x-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="w-2 h-2 bg-purple-400 rounded-full"
            animate={{
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5],
            }}
            transition={{
              duration: 0.6,
              repeat: Infinity,
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.div>
    </div>
  );
}