import React from 'react';
import ISTTimer from './ui/ISTTimer';

interface MainAppProps {
  user: any;
  onLogout: () => void;
}

export default function MainApp({ user, onLogout }: MainAppProps) {
        return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: 'linear-gradient(135deg, #7c3aed, #a855f7)',
      display: 'flex',
      flexDirection: 'column',
      fontFamily: 'Arial, sans-serif'
    }}>
      {/* Header */}
      <div style={{
        background: 'rgba(255,255,255,0.1)',
        padding: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        backdropFilter: 'blur(10px)'
      }}>
        <h1 style={{ color: 'white', margin: 0, fontSize: '1.5rem' }}>
          SKILL SWAP
        </h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <ISTTimer 
            showDate={true}
            showSeconds={true}
            format="12h"
            style={{ color: 'white' }}
          />
          <span style={{ color: 'white' }}>Welcome, {user.name}!</span>
          <button
            onClick={onLogout}
            style={{
              padding: '0.5rem 1rem',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.3)',
              background: 'rgba(255,255,255,0.1)',
              color: 'white',
              cursor: 'pointer'
            }}
          >
            Logout
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        flex: 1,
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'white'
      }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '2rem', textAlign: 'center' }}>
          🎉 Welcome to Skill Swap!
        </h2>
        
        <div style={{
          background: 'rgba(255,255,255,0.1)',
          padding: '2rem',
          borderRadius: '15px',
          backdropFilter: 'blur(10px)',
          border: '1px solid rgba(255,255,255,0.2)',
          maxWidth: '600px',
          width: '100%'
        }}>
          <h3 style={{ marginBottom: '1rem', textAlign: 'center' }}>
            Your Profile
          </h3>
          
          <div style={{ marginBottom: '1rem' }}>
            <strong>Name:</strong> {user.name}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Email:</strong> {user.email}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Username:</strong> {user.username || 'Not set'}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Bio:</strong> {user.bio || 'Not set'}
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <strong>Skills:</strong> {user.skills?.length > 0 ? user.skills.join(', ') : 'None added'}
          </div>
      </div>

        <div style={{
          marginTop: '2rem',
          textAlign: 'center',
          opacity: 0.8
        }}>
          <p>🚀 Full app features coming soon!</p>
          <p>Posts, Teams, Events, Chats, and more...</p>
        </div>
      </div>
    </div>
  );
}