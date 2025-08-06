import React, { useState, useEffect } from 'react';
import { useUser } from '../context/UserContext';
import LessonModal from '../components/LessonModal';
import { BookOpen, Clock, Star, Lock, CheckCircle, Play } from 'lucide-react';

const LessonsPage = () => {
  const { user } = useUser();
  const [selectedLesson, setSelectedLesson] = useState(null);
  const [lessons, setLessons] = useState([]);

  useEffect(() => {
    // Initialize lessons data
    const lessonsData = [
      {
        id: 1,
        title: 'What is Blockchain?',
        description: 'Learn the fundamentals of blockchain technology and how it works.',
        level: 'beginner',
        duration: '15 min',
        rating: 4.8,
        isPremium: false,
        isCompleted: user?.completedLessons?.includes(1) || false,
        content: {
          type: 'interactive',
          sections: [
            {
              title: 'Introduction to Blockchain',
              content: 'A blockchain is a distributed ledger technology that maintains a continuously growing list of records, called blocks, which are linked and secured using cryptography.',
              interactive: {
                type: 'quiz',
                question: 'What is a blockchain?',
                options: [
                  'A type of cryptocurrency',
                  'A distributed ledger technology',
                  'A programming language',
                  'A type of database'
                ],
                correct: 1
              }
            },
            {
              title: 'Key Properties',
              content: 'Blockchain has three key properties: decentralization, transparency, and immutability. These properties make it ideal for creating trust without intermediaries.',
              interactive: {
                type: 'drag-drop',
                question: 'Match the properties with their descriptions',
                items: [
                  { id: 'decentralization', text: 'Decentralization' },
                  { id: 'transparency', text: 'Transparency' },
                  { id: 'immutability', text: 'Immutability' }
                ],
                targets: [
                  { id: 'no-single-point', text: 'No single point of control' },
                  { id: 'public-ledger', text: 'All transactions are visible' },
                  { id: 'cannot-change', text: 'Records cannot be altered' }
                ]
              }
            }
          ]
        }
      },
      {
        id: 2,
        title: 'Cryptocurrency Basics',
        description: 'Understand digital currencies and how they work on blockchain.',
        level: 'beginner',
        duration: '20 min',
        rating: 4.7,
        isPremium: false,
        isCompleted: user?.completedLessons?.includes(2) || false,
        content: {
          type: 'interactive',
          sections: [
            {
              title: 'What is Cryptocurrency?',
              content: 'Cryptocurrency is a digital or virtual currency secured by cryptography, making it nearly impossible to counterfeit or double-spend.',
              interactive: {
                type: 'quiz',
                question: 'What makes cryptocurrency secure?',
                options: [
                  'Government backing',
                  'Cryptography',
                  'Bank guarantees',
                  'Physical storage'
                ],
                correct: 1
              }
            }
          ]
        }
      },
      {
        id: 3,
        title: 'Smart Contracts',
        description: 'Explore self-executing contracts with terms directly written into code.',
        level: 'intermediate',
        duration: '25 min',
        rating: 4.9,
        isPremium: true,
        isCompleted: user?.completedLessons?.includes(3) || false,
        content: {
          type: 'interactive',
          sections: [
            {
              title: 'Introduction to Smart Contracts',
              content: 'Smart contracts are self-executing contracts with the terms of the agreement directly written into lines of code.',
              interactive: {
                type: 'code-example',
                language: 'solidity',
                code: `pragma solidity ^0.8.0;

contract SimpleContract {
    string public message;
    
    constructor(string memory _message) {
        message = _message;
    }
    
    function updateMessage(string memory _newMessage) public {
        message = _newMessage;
    }
}`
              }
            }
          ]
        }
      },
      {
        id: 4,
        title: 'DeFi Fundamentals',
        description: 'Discover decentralized finance and its applications.',
        level: 'intermediate',
        duration: '30 min',
        rating: 4.8,
        isPremium: true,
        isCompleted: user?.completedLessons?.includes(4) || false,
        content: {
          type: 'interactive',
          sections: [
            {
              title: 'What is DeFi?',
              content: 'Decentralized Finance (DeFi) refers to financial services built on blockchain technology that operate without traditional intermediaries.',
              interactive: {
                type: 'simulation',
                scenario: 'lending-protocol',
                description: 'Simulate lending and borrowing in a DeFi protocol'
              }
            }
          ]
        }
      },
      {
        id: 5,
        title: 'NFTs and Digital Assets',
        description: 'Learn about non-fungible tokens and digital ownership.',
        level: 'intermediate',
        duration: '20 min',
        rating: 4.6,
        isPremium: true,
        isCompleted: user?.completedLessons?.includes(5) || false,
        content: {
          type: 'interactive',
          sections: [
            {
              title: 'Understanding NFTs',
              content: 'Non-Fungible Tokens (NFTs) are unique digital assets that represent ownership of specific items or content on the blockchain.',
              interactive: {
                type: 'creation-tool',
                description: 'Create your own NFT metadata'
              }
            }
          ]
        }
      },
      {
        id: 6,
        title: 'Blockchain Security',
        description: 'Advanced security concepts and best practices.',
        level: 'advanced',
        duration: '35 min',
        rating: 4.9,
        isPremium: true,
        isCompleted: user?.completedLessons?.includes(6) || false,
        content: {
          type: 'interactive',
          sections: [
            {
              title: 'Security Fundamentals',
              content: 'Understanding common attack vectors and how to protect against them.',
              interactive: {
                type: 'case-study',
                scenario: 'security-incident',
                description: 'Analyze real-world security incidents'
              }
            }
          ]
        }
      }
    ];

    setLessons(lessonsData);
  }, [user]);

  const getLevelBadge = (level) => {
    const badges = {
      beginner: 'badge-beginner',
      intermediate: 'badge-intermediate',
      advanced: 'badge-advanced'
    };
    return badges[level] || 'badge-beginner';
  };

  const canAccessLesson = (lesson) => {
    return !lesson.isPremium || user?.isPremium;
  };

  const handleLessonClick = (lesson) => {
    if (canAccessLesson(lesson)) {
      setSelectedLesson(lesson);
    }
  };

  const freeLessons = lessons.filter(lesson => !lesson.isPremium);
  const premiumLessons = lessons.filter(lesson => lesson.isPremium);

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', padding: '40px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
            Blockchain 101 Interactive Lessons
          </h1>
          <p style={{ fontSize: '18px', color: '#6b7280', maxWidth: '600px', margin: '0 auto' }}>
            Master blockchain fundamentals through our step-by-step interactive tutorials designed for complete beginners.
          </p>
        </div>

        {/* Progress Overview */}
        {user && (
          <div className="card" style={{ marginBottom: '40px', background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)', color: 'white' }}>
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', marginBottom: '16px' }}>Your Progress</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: '24px', fontWeight: 'bold' }}>{user.completedLessons?.length || 0}/{lessons.length}</div>
                <div style={{ opacity: 0.9 }}>Lessons Completed</div>
              </div>
              <div style={{ flex: 1, minWidth: '200px' }}>
                <div className="progress-bar" style={{ background: 'rgba(255, 255, 255, 0.2)' }}>
                  <div 
                    className="progress-fill" 
                    style={{ 
                      width: `${((user.completedLessons?.length || 0) / lessons.length) * 100}%`,
                      background: 'white'
                    }}
                  ></div>
                </div>
              </div>
              <div>
                <span className="badge badge-beginner" style={{ background: 'white', color: '#6366f1' }}>
                  {user.knowledgeLevel}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Free Lessons */}
        <section style={{ marginBottom: '60px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <BookOpen size={28} />
            Free Lessons
          </h2>
          <div className="grid grid-2">
            {freeLessons.map((lesson) => (
              <div
                key={lesson.id}
                className="card"
                style={{ cursor: 'pointer', position: 'relative' }}
                onClick={() => handleLessonClick(lesson)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <span className={`badge ${getLevelBadge(lesson.level)}`}>
                    {lesson.level}
                  </span>
                  {lesson.isCompleted && (
                    <CheckCircle size={20} color="#10b981" />
                  )}
                </div>

                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>
                  {lesson.title}
                </h3>
                <p style={{ color: '#6b7280', marginBottom: '20px', lineHeight: '1.5' }}>
                  {lesson.description}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6b7280' }}>
                      <Clock size={16} />
                      {lesson.duration}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6b7280' }}>
                      <Star size={16} />
                      {lesson.rating}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6366f1' }}>
                    <Play size={16} />
                    Start Lesson
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Premium Lessons */}
        <section>
          <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Star size={28} color="#f59e0b" />
            Premium Lessons
          </h2>
          <div className="grid grid-2">
            {premiumLessons.map((lesson) => (
              <div
                key={lesson.id}
                className="card"
                style={{ 
                  cursor: canAccessLesson(lesson) ? 'pointer' : 'not-allowed',
                  position: 'relative',
                  opacity: canAccessLesson(lesson) ? 1 : 0.7
                }}
                onClick={() => handleLessonClick(lesson)}
              >
                {!canAccessLesson(lesson) && (
                  <div style={{ position: 'absolute', top: '16px', right: '16px' }}>
                    <Lock size={20} color="#6b7280" />
                  </div>
                )}

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <span className={`badge ${getLevelBadge(lesson.level)}`}>
                    {lesson.level}
                  </span>
                  {lesson.isCompleted && canAccessLesson(lesson) && (
                    <CheckCircle size={20} color="#10b981" />
                  )}
                </div>

                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>
                  {lesson.title}
                </h3>
                <p style={{ color: '#6b7280', marginBottom: '20px', lineHeight: '1.5' }}>
                  {lesson.description}
                </p>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '16px', borderTop: '1px solid #e5e7eb' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6b7280' }}>
                      <Clock size={16} />
                      {lesson.duration}
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6b7280' }}>
                      <Star size={16} />
                      {lesson.rating}
                    </div>
                  </div>
                  {canAccessLesson(lesson) ? (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6366f1' }}>
                      <Play size={16} />
                      Start Lesson
                    </div>
                  ) : (
                    <button className="btn btn-premium" style={{ fontSize: '14px', padding: '8px 16px' }}>
                      Upgrade to Premium
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Upgrade CTA for non-premium users */}
        {user && !user.isPremium && (
          <div className="card" style={{ marginTop: '60px', textAlign: 'center', background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white' }}>
            <Star size={48} style={{ margin: '0 auto 20px' }} />
            <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '16px' }}>
              Unlock Premium Lessons
            </h3>
            <p style={{ fontSize: '16px', marginBottom: '24px', opacity: 0.9 }}>
              Get access to advanced topics, interactive simulations, and exclusive content to accelerate your blockchain learning journey.
            </p>
            <button className="btn btn-primary" style={{ background: 'white', color: '#f5576c', fontSize: '16px', padding: '12px 24px' }}>
              Upgrade to Premium - $9.99/month
            </button>
          </div>
        )}
      </div>

      {selectedLesson && (
        <LessonModal
          lesson={selectedLesson}
          onClose={() => setSelectedLesson(null)}
        />
      )}
    </div>
  );
};

export default LessonsPage;