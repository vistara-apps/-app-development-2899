import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useUser } from '../context/UserContext';
import AuthModal from './AuthModal';
import { Blocks, Menu, X } from 'lucide-react';

const Header = () => {
  const location = useLocation();
  const { user, logout } = useUser();
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/', current: location.pathname === '/' },
    { name: 'Lessons', href: '/lessons', current: location.pathname === '/lessons' },
    { name: 'Visualizer', href: '/visualizer', current: location.pathname === '/visualizer' },
    { name: 'Templates', href: '/templates', current: location.pathname === '/templates' },
  ];

  if (user) {
    navigation.push({ name: 'Dashboard', href: '/dashboard', current: location.pathname === '/dashboard' });
  }

  return (
    <>
      <header style={{ background: 'rgba(255, 255, 255, 0.95)', backdropFilter: 'blur(10px)', position: 'sticky', top: 0, zIndex: 50, borderBottom: '1px solid #e5e7eb' }}>
        <div className="container">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '80px' }}>
            {/* Logo */}
            <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none', color: '#1f2937', fontWeight: 'bold', fontSize: '24px' }}>
              <Blocks size={32} color="#6366f1" />
              BlockchainBoost
            </Link>

            {/* Desktop Navigation */}
            <nav style={{ display: 'flex', alignItems: 'center', gap: '32px' }} className="hidden-mobile">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  style={{
                    textDecoration: 'none',
                    color: item.current ? '#6366f1' : '#6b7280',
                    fontWeight: item.current ? '600' : '500',
                    padding: '8px 16px',
                    borderRadius: '8px',
                    transition: 'all 0.2s ease'
                  }}
                  onMouseEnter={(e) => {
                    if (!item.current) {
                      e.target.style.color = '#374151';
                      e.target.style.background = '#f9fafb';
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!item.current) {
                      e.target.style.color = '#6b7280';
                      e.target.style.background = 'transparent';
                    }
                  }}
                >
                  {item.name}
                </Link>
              ))}
            </nav>

            {/* Desktop Auth & Wallet */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }} className="hidden-mobile">
              <ConnectButton />
              {user ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                  <span style={{ color: '#6b7280', fontSize: '14px' }}>Welcome, {user.name}</span>
                  <button onClick={logout} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '14px' }}>
                    Logout
                  </button>
                </div>
              ) : (
                <button onClick={() => setShowAuthModal(true)} className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '14px' }}>
                  Sign In
                </button>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{ display: 'none', padding: '8px', border: 'none', background: 'none', cursor: 'pointer' }}
              className="mobile-only"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div style={{ display: 'none', padding: '20px 0', borderTop: '1px solid #e5e7eb' }} className="mobile-only">
              <nav style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    style={{
                      textDecoration: 'none',
                      color: item.current ? '#6366f1' : '#6b7280',
                      fontWeight: item.current ? '600' : '500',
                      padding: '12px 16px',
                      borderRadius: '8px',
                      background: item.current ? '#f0f9ff' : 'transparent'
                    }}
                  >
                    {item.name}
                  </Link>
                ))}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                  <ConnectButton />
                  {user ? (
                    <>
                      <span style={{ color: '#6b7280', fontSize: '14px', padding: '0 16px' }}>Welcome, {user.name}</span>
                      <button onClick={logout} className="btn btn-secondary">
                        Logout
                      </button>
                    </>
                  ) : (
                    <button onClick={() => { setShowAuthModal(true); setIsMobileMenuOpen(false); }} className="btn btn-primary">
                      Sign In
                    </button>
                  )}
                </div>
              </nav>
            </div>
          )}
        </div>
      </header>

      {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile {
            display: none !important;
          }
          .mobile-only {
            display: block !important;
          }
        }
        @media (min-width: 769px) {
          .mobile-only {
            display: none !important;
          }
        }
      `}</style>
    </>
  );
};

export default Header;