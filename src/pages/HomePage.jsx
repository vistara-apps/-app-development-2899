import React from 'react';
import { Link } from 'react-router-dom';
import { useUser } from '../context/UserContext';
import { BookOpen, Eye, Layers, Star, Users, Award, ArrowRight } from 'lucide-react';

const HomePage = () => {
  const { user } = useUser();

  const features = [
    {
      icon: <BookOpen size={40} />,
      title: 'Interactive Lessons',
      description: 'Step-by-step tutorials that teach blockchain concepts through gamified learning experiences.',
      link: '/lessons',
      color: '#6366f1'
    },
    {
      icon: <Eye size={40} />,
      title: 'Use Case Visualizer',
      description: 'Explore real-world blockchain applications through interactive visualizations.',
      link: '/visualizer',
      color: '#8b5cf6'
    },
    {
      icon: <Layers size={40} />,
      title: 'App Templates',
      description: 'Customizable no-code templates for building blockchain-based applications.',
      link: '/templates',
      color: '#ec4899'
    }
  ];

  const stats = [
    { icon: <Users size={24} />, value: '10,000+', label: 'Students Enrolled' },
    { icon: <BookOpen size={24} />, value: '50+', label: 'Interactive Lessons' },
    { icon: <Award size={24} />, value: '95%', label: 'Completion Rate' },
    { icon: <Star size={24} />, value: '4.9/5', label: 'Average Rating' }
  ];

  return (
    <div>
      {/* Hero Section */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
            <h1 style={{ fontSize: '48px', fontWeight: 'bold', marginBottom: '24px', lineHeight: '1.2' }}>
              Demystify blockchain for anyone, anytime
            </h1>
            <p style={{ fontSize: '20px', marginBottom: '40px', opacity: 0.9, lineHeight: '1.6' }}>
              Learn blockchain fundamentals through interactive lessons, visualize real-world use cases, 
              and build your own blockchain apps with our no-code templates.
            </p>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
              {user ? (
                <Link to="/dashboard" className="btn btn-primary" style={{ background: 'white', color: '#6366f1', fontSize: '18px', padding: '16px 32px' }}>
                  Go to Dashboard <ArrowRight size={20} />
                </Link>
              ) : (
                <Link to="/lessons" className="btn btn-primary" style={{ background: 'white', color: '#6366f1', fontSize: '18px', padding: '16px 32px' }}>
                  Start Learning <ArrowRight size={20} />
                </Link>
              )}
              <Link to="/visualizer" className="btn btn-secondary" style={{ background: 'transparent', color: 'white', border: '2px solid white', fontSize: '18px', padding: '16px 32px' }}>
                Explore Use Cases
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section style={{ padding: '60px 0', background: 'white' }}>
        <div className="container">
          <div className="grid grid-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
            {stats.map((stat, index) => (
              <div key={index} style={{ textAlign: 'center', padding: '20px' }}>
                <div style={{ color: '#6366f1', marginBottom: '12px', display: 'flex', justifyContent: 'center' }}>
                  {stat.icon}
                </div>
                <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
                  {stat.value}
                </div>
                <div style={{ color: '#6b7280', fontSize: '16px' }}>
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section style={{ padding: '80px 0', background: '#f9fafb' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '60px' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
              Everything you need to master blockchain
            </h2>
            <p style={{ fontSize: '18px', color: '#6b7280', maxWidth: '600px', margin: '0 auto' }}>
              Our comprehensive platform provides interactive learning, practical visualization, and powerful tools to build your blockchain expertise.
            </p>
          </div>

          <div className="grid grid-3">
            {features.map((feature, index) => (
              <div key={index} className="card" style={{ textAlign: 'center', position: 'relative' }}>
                <div style={{ color: feature.color, marginBottom: '20px', display: 'flex', justifyContent: 'center' }}>
                  {feature.icon}
                </div>
                <h3 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
                  {feature.title}
                </h3>
                <p style={{ color: '#6b7280', marginBottom: '24px', lineHeight: '1.6' }}>
                  {feature.description}
                </p>
                <Link to={feature.link} className="btn btn-primary" style={{ width: '100%' }}>
                  Get Started <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section style={{ padding: '80px 0', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '36px', fontWeight: 'bold', marginBottom: '20px' }}>
              Ready to start your blockchain journey?
            </h2>
            <p style={{ fontSize: '18px', marginBottom: '32px', opacity: 0.9 }}>
              Join thousands of students who are already learning blockchain with BlockchainBoost. 
              Start with our free lessons and unlock premium features as you progress.
            </p>
            {!user && (
              <Link to="/lessons" className="btn btn-primary" style={{ background: 'white', color: '#6366f1', fontSize: '18px', padding: '16px 32px' }}>
                Start Learning for Free <ArrowRight size={20} />
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;