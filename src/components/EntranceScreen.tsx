import React from 'react';

export default function EntranceScreen() {
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      color: 'white',
      fontFamily: 'Arial, sans-serif'
    }}>
      <h1 style={{ 
        fontSize: '4rem', 
        marginBottom: '2rem', 
        textAlign: 'center',
        letterSpacing: '0.1em',
        fontWeight: 'bold'
      }}>
        SKILL SWAP
      </h1>
      <p style={{ 
        fontSize: '1.5rem', 
        textAlign: 'center', 
        marginBottom: '1rem',
        opacity: 0.9
      }}>
        learn and teach and unlock the powers in you
      </p>
      <div style={{
        marginTop: '3rem',
        padding: '1rem',
        background: 'rgba(255,255,255,0.1)',
        borderRadius: '10px',
        textAlign: 'center'
      }}>
        <p style={{ fontSize: '0.9rem', margin: 0 }}>
          Loading...
        </p>
      </div>
    </div>
  );
}