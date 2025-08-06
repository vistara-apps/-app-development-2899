import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { X } from 'lucide-react';

const AuthModal = ({ onClose }) => {
  const { login } = useUser();
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    knowledgeLevel: 'beginner'
  });
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));

      if (isSignUp) {
        // Sign up flow
        if (!formData.name || !formData.email || !formData.password) {
          throw new Error('Please fill in all fields');
        }
        if (formData.password.length < 6) {
          throw new Error('Password must be at least 6 characters');
        }

        const newUser = {
          id: Date.now(),
          name: formData.name,
          email: formData.email,
          knowledgeLevel: formData.knowledgeLevel,
          createdAt: new Date().toISOString(),
          completedLessons: [],
          savedProjects: [],
          certificates: []
        };

        login(newUser);
      } else {
        // Sign in flow
        if (!formData.email || !formData.password) {
          throw new Error('Please enter email and password');
        }

        // For demo purposes, create a user if they don't exist
        const existingUser = {
          id: 1,
          name: formData.email.split('@')[0],
          email: formData.email,
          knowledgeLevel: 'beginner',
          createdAt: new Date().toISOString(),
          completedLessons: [],
          savedProjects: [],
          certificates: []
        };

        login(existingUser);
      }

      onClose();
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
            {isSignUp ? 'Create Account' : 'Sign In'}
          </h2>
          <button
            onClick={onClose}
            style={{ padding: '8px', border: 'none', background: 'none', cursor: 'pointer', borderRadius: '4px' }}
            onMouseEnter={(e) => e.target.style.background = '#f3f4f6'}
            onMouseLeave={(e) => e.target.style.background = 'none'}
          >
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />
            </div>
          )}

          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          {isSignUp && (
            <div className="form-group">
              <label htmlFor="knowledgeLevel">Blockchain Knowledge Level</label>
              <select
                id="knowledgeLevel"
                name="knowledgeLevel"
                value={formData.knowledgeLevel}
                onChange={handleChange}
              >
                <option value="beginner">Beginner - I'm new to blockchain</option>
                <option value="intermediate">Intermediate - I have some knowledge</option>
                <option value="advanced">Advanced - I'm quite experienced</option>
              </select>
            </div>
          )}

          {error && <div className="error">{error}</div>}

          <button
            type="submit"
            className="btn btn-primary"
            style={{ width: '100%', marginTop: '20px' }}
            disabled={isLoading}
          >
            {isLoading ? (
              <span className="loading"></span>
            ) : (
              isSignUp ? 'Create Account' : 'Sign In'
            )}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '24px' }}>
          <button
            onClick={() => setIsSignUp(!isSignUp)}
            style={{ background: 'none', border: 'none', color: '#6366f1', cursor: 'pointer', textDecoration: 'underline' }}
          >
            {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;