import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import { Link } from 'react-router-dom';
import { BookOpen, Eye, Layers, Award, TrendingUp, Clock, Target, Star } from 'lucide-react';

const DashboardPage = () => {
  const { user } = useUser();
  const [stats, setStats] = useState({
    lessonsCompleted: 0,
    totalLessons: 6,
    projectsSaved: 0,
    certificates: 0,
    streakDays: 5
  });

  useEffect(() => {
    if (user) {
      setStats({
        lessonsCompleted: user.completedLessons?.length || 0,
        totalLessons: 6,
        projectsSaved: user.savedProjects?.length || 0,
        certificates: user.certificates?.length || 0,
        streakDays: 5
      });
    }
  }, [user]);

  const recentActivity = [
    {
      id: 1,
      type: 'lesson',
      title: 'Completed "What is Blockchain?"',
      timestamp: '2 hours ago',
      icon: <BookOpen size={16} />
    },
    {
      id: 2,
      type: 'visualization',
      title: 'Explored Cross-Border Payments',
      timestamp: '1 day ago',
      icon: <Eye size={16} />
    },
    {
      id: 3,
      type: 'template',
      title: 'Downloaded NFT Marketplace Template',
      timestamp: '3 days ago',
      icon: <Layers size={16} />
    }
  ];

  const recommendations = [
    {
      id: 1,
      type: 'lesson',
      title: 'Cryptocurrency Basics',
      description: 'Continue your learning journey with digital currencies',
      link: '/lessons',
      icon: <BookOpen size={20} />,
      difficulty: 'beginner'
    },
    {
      id: 2,
      type: 'visualization',
      title: 'DeFi Lending Simulation',
      description: 'Explore decentralized finance protocols',
      link: '/visualizer',
      icon: <Eye size={20} />,
      difficulty: 'intermediate'
    },
    {
      id: 3,
      type: 'template',
      title: 'Supply Chain Tracker',
      description: 'Build your first blockchain app',
      link: '/templates',
      icon: <Layers size={20} />,
      difficulty: 'beginner'
    }
  ];

  const progressPercentage = Math.round((stats.lessonsCompleted / stats.totalLessons) * 100);

  if (!user) {
    return (
      <div style={{ minHeight: '100vh', background: '#f9fafb', padding: '40px 0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '24px', color: '#1f2937', marginBottom: '16px' }}>Please sign in to view your dashboard</h2>
          <Link to="/" className="btn btn-primary">Go to Home</Link>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', padding: '40px 0' }}>
      <div className="container">
        {/* Welcome Header */}
        <div style={{ marginBottom: '40px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
            Welcome back, {user.name}! 👋
          </h1>
          <p style={{ fontSize: '18px', color: '#6b7280' }}>
            Continue your blockchain learning journey and track your progress.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-2" style={{ marginBottom: '40px', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          <div className="card" style={{ background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color: 'white' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <BookOpen size={24} />
              <h3 style={{ fontSize: '16px', fontWeight: '600' }}>Lessons Progress</h3>
            </div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', marginBottom: '8px' }}>
              {stats.lessonsCompleted}/{stats.totalLessons}
            </div>
            <div className="progress-bar" style={{ background: 'rgba(255, 255, 255, 0.2)' }}>
              <div 
                className="progress-fill" 
                style={{ width: `${progressPercentage}%`, background: 'white' }}
              ></div>
            </div>
            <div style={{ fontSize: '14px', opacity: 0.9, marginTop: '8px' }}>
              {progressPercentage}% Complete
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <Target size={24} color="#10b981" />
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>Learning Streak</h3>
            </div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '4px' }}>
              {stats.streakDays} days
            </div>
            <div style={{ color: '#6b7280', fontSize: '14px' }}>
              Keep it up! You're on fire 🔥
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <Layers size={24} color="#f59e0b" />
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>Saved Projects</h3>
            </div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '4px' }}>
              {stats.projectsSaved}
            </div>
            <div style={{ color: '#6b7280', fontSize: '14px' }}>
              Templates and use cases
            </div>
          </div>

          <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
              <Award size={24} color="#ef4444" />
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#1f2937' }}>Certificates</h3>
            </div>
            <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#1f2937', marginBottom: '4px' }}>
              {stats.certificates}
            </div>
            <div style={{ color: '#6b7280', fontSize: '14px' }}>
              Earned achievements
            </div>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '40px' }}>
          {/* Main Content */}
          <div>
            {/* Recommendations */}
            <section style={{ marginBottom: '40px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <TrendingUp size={24} />
                Recommended for You
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                {recommendations.map((item) => (
                  <div key={item.id} className="card" style={{ padding: '20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ 
                        background: '#f3f4f6', 
                        padding: '12px', 
                        borderRadius: '8px',
                        color: '#6366f1'
                      }}>
                        {item.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                          <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>
                            {item.title}
                          </h3>
                          <span style={{
                            background: item.difficulty === 'beginner' ? '#dcfce7' : '#fef3c7',
                            color: item.difficulty === 'beginner' ? '#166534' : '#92400e',
                            padding: '2px 8px',
                            borderRadius: '12px',
                            fontSize: '12px',
                            fontWeight: '600'
                          }}>
                            {item.difficulty}
                          </span>
                        </div>
                        <p style={{ color: '#6b7280', marginBottom: '12px' }}>
                          {item.description}
                        </p>
                        <Link to={item.link} className="btn btn-primary" style={{ fontSize: '14px', padding: '8px 16px' }}>
                          Get Started
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Quick Actions */}
            <section>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937', marginBottom: '20px' }}>
                Quick Actions
              </h2>
              <div className="grid grid-3">
                <Link to="/lessons" className="card" style={{ textDecoration: 'none', color: 'inherit', textAlign: 'center', padding: '32px 20px' }}>
                  <BookOpen size={32} color="#6366f1" style={{ margin: '0 auto 16px' }} />
                  <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
                    Continue Learning
                  </h3>
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>
                    Pick up where you left off
                  </p>
                </Link>

                <Link to="/visualizer" className="card" style={{ textDecoration: 'none', color: 'inherit', textAlign: 'center', padding: '32px 20px' }}>
                  <Eye size={32} color="#8b5cf6" style={{ margin: '0 auto 16px' }} />
                  <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
                    Explore Use Cases
                  </h3>
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>
                    Discover new applications
                  </p>
                </Link>

                <Link to="/templates" className="card" style={{ textDecoration: 'none', color: 'inherit', textAlign: 'center', padding: '32px 20px' }}>
                  <Layers size={32} color="#ec4899" style={{ margin: '0 auto 16px' }} />
                  <h3 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
                    Build an App
                  </h3>
                  <p style={{ color: '#6b7280', fontSize: '14px' }}>
                    Use our templates
                  </p>
                </Link>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div>
            {/* Recent Activity */}
            <section style={{ marginBottom: '32px' }}>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Clock size={20} />
                Recent Activity
              </h3>
              <div className="card" style={{ padding: '16px' }}>
                {recentActivity.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                    {recentActivity.map((activity) => (
                      <div key={activity.id} style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '8px 0' }}>
                        <div style={{ color: '#6366f1' }}>
                          {activity.icon}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontSize: '14px', fontWeight: '500', color: '#1f2937', marginBottom: '2px' }}>
                            {activity.title}
                          </div>
                          <div style={{ fontSize: '12px', color: '#6b7280' }}>
                            {activity.timestamp}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '20px', color: '#6b7280' }}>
                    <Clock size={24} style={{ margin: '0 auto 8px', opacity: 0.5 }} />
                    <div style={{ fontSize: '14px' }}>No recent activity</div>
                  </div>
                )}
              </div>
            </section>

            {/* Achievements */}
            <section>
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Award size={20} />
                Achievements
              </h3>
              <div className="card" style={{ padding: '16px' }}>
                <div style={{ textAlign: 'center', padding: '20px', color: '#6b7280' }}>
                  <Award size={24} style={{ margin: '0 auto 8px', opacity: 0.5 }} />
                  <div style={{ fontSize: '14px', marginBottom: '8px' }}>Complete your first lesson to unlock achievements!</div>
                  <Link to="/lessons" className="btn btn-primary" style={{ fontSize: '12px', padding: '6px 12px' }}>
                    Start Learning
                  </Link>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .container > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
};

export default DashboardPage;