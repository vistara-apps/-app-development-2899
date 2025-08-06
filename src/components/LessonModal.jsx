import React, { useState } from 'react';
import { useUser } from '../context/UserContext';
import { X, CheckCircle, ArrowRight, ArrowLeft, Award } from 'lucide-react';

const LessonModal = ({ lesson, onClose }) => {
  const { user, updateUser } = useUser();
  const [currentSection, setCurrentSection] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});
  const [showFeedback, setShowFeedback] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const sections = lesson.content.sections;
  const currentSectionData = sections[currentSection];

  const handleAnswer = (answer) => {
    setUserAnswers(prev => ({
      ...prev,
      [currentSection]: answer
    }));
    setShowFeedback(true);
  };

  const handleNext = () => {
    if (currentSection < sections.length - 1) {
      setCurrentSection(prev => prev + 1);
      setShowFeedback(false);
    } else {
      // Lesson completed
      setIsCompleted(true);
      if (user && !user.completedLessons?.includes(lesson.id)) {
        const updatedCompletedLessons = [...(user.completedLessons || []), lesson.id];
        updateUser({ completedLessons: updatedCompletedLessons });
      }
    }
  };

  const handlePrevious = () => {
    if (currentSection > 0) {
      setCurrentSection(prev => prev - 1);
      setShowFeedback(false);
    }
  };

  const renderInteractive = (interactive) => {
    switch (interactive.type) {
      case 'quiz':
        return (
          <div style={{ marginTop: '24px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
              {interactive.question}
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {interactive.options.map((option, index) => (
                <button
                  key={index}
                  onClick={() => handleAnswer(index)}
                  disabled={showFeedback}
                  style={{
                    padding: '12px 16px',
                    border: '2px solid #e5e7eb',
                    borderRadius: '8px',
                    background: userAnswers[currentSection] === index 
                      ? (index === interactive.correct ? '#dcfce7' : '#fee2e2')
                      : 'white',
                    borderColor: userAnswers[currentSection] === index 
                      ? (index === interactive.correct ? '#16a34a' : '#dc2626')
                      : '#e5e7eb',
                    color: userAnswers[currentSection] === index 
                      ? (index === interactive.correct ? '#16a34a' : '#dc2626')
                      : '#374151',
                    cursor: showFeedback ? 'default' : 'pointer',
                    textAlign: 'left',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {option}
                </button>
              ))}
            </div>
            {showFeedback && (
              <div style={{ 
                marginTop: '16px', 
                padding: '12px', 
                borderRadius: '8px',
                background: userAnswers[currentSection] === interactive.correct ? '#dcfce7' : '#fee2e2',
                color: userAnswers[currentSection] === interactive.correct ? '#16a34a' : '#dc2626'
              }}>
                {userAnswers[currentSection] === interactive.correct 
                  ? '✅ Correct! Well done.' 
                  : `❌ Incorrect. The correct answer is: ${interactive.options[interactive.correct]}`
                }
              </div>
            )}
          </div>
        );

      case 'code-example':
        return (
          <div style={{ marginTop: '24px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
              Code Example - {interactive.language}
            </h4>
            <pre style={{
              background: '#1f2937',
              color: '#f9fafb',
              padding: '20px',
              borderRadius: '8px',
              overflow: 'auto',
              fontSize: '14px',
              lineHeight: '1.5'
            }}>
              <code>{interactive.code}</code>
            </pre>
            <button
              onClick={() => handleAnswer('viewed')}
              className="btn btn-primary"
              style={{ marginTop: '16px' }}
            >
              I understand this code
            </button>
          </div>
        );

      case 'simulation':
        return (
          <div style={{ marginTop: '24px' }}>
            <h4 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '16px' }}>
              Interactive Simulation
            </h4>
            <div style={{
              background: '#f3f4f6',
              border: '2px dashed #9ca3af',
              borderRadius: '8px',
              padding: '40px',
              textAlign: 'center'
            }}>
              <p style={{ color: '#6b7280', marginBottom: '16px' }}>
                {interactive.description}
              </p>
              <button
                onClick={() => handleAnswer('simulated')}
                className="btn btn-primary"
              >
                Start Simulation
              </button>
            </div>
          </div>
        );

      default:
        return (
          <button
            onClick={() => handleAnswer('completed')}
            className="btn btn-primary"
            style={{ marginTop: '24px' }}
          >
            Continue
          </button>
        );
    }
  };

  if (isCompleted) {
    return (
      <div className="modal-overlay" onClick={onClose}>
        <div className="modal" onClick={(e) => e.stopPropagation()} style={{ textAlign: 'center' }}>
          <Award size={64} color="#10b981" style={{ margin: '0 auto 24px' }} />
          <h2 style={{ fontSize: '28px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
            Congratulations! 🎉
          </h2>
          <p style={{ fontSize: '18px', color: '#6b7280', marginBottom: '32px' }}>
            You've successfully completed "{lesson.title}". You're one step closer to mastering blockchain!
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button onClick={onClose} className="btn btn-primary">
              Return to Lessons
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal" 
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '800px', maxHeight: '90vh' }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px', paddingBottom: '16px', borderBottom: '1px solid #e5e7eb' }}>
          <div>
            <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
              {lesson.title}
            </h2>
            <p style={{ color: '#6b7280', marginTop: '4px' }}>
              Section {currentSection + 1} of {sections.length}
            </p>
          </div>
          <button
            onClick={onClose}
            style={{ padding: '8px', border: 'none', background: 'none', cursor: 'pointer', borderRadius: '4px' }}
          >
            <X size={20} />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="progress-bar" style={{ marginBottom: '32px' }}>
          <div 
            className="progress-fill" 
            style={{ width: `${((currentSection + 1) / sections.length) * 100}%` }}
          ></div>
        </div>

        {/* Content */}
        <div style={{ marginBottom: '32px' }}>
          <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
            {currentSectionData.title}
          </h3>
          <p style={{ color: '#374151', lineHeight: '1.6', marginBottom: '20px' }}>
            {currentSectionData.content}
          </p>

          {currentSectionData.interactive && renderInteractive(currentSectionData.interactive)}
        </div>

        {/* Navigation */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '24px', borderTop: '1px solid #e5e7eb' }}>
          <button
            onClick={handlePrevious}
            disabled={currentSection === 0}
            className="btn btn-secondary"
            style={{ opacity: currentSection === 0 ? 0.5 : 1 }}
          >
            <ArrowLeft size={16} />
            Previous
          </button>

          <span style={{ color: '#6b7280' }}>
            {currentSection + 1} / {sections.length}
          </span>

          <button
            onClick={handleNext}
            disabled={currentSectionData.interactive && !showFeedback && !userAnswers[currentSection]}
            className="btn btn-primary"
            style={{ 
              opacity: (currentSectionData.interactive && !showFeedback && !userAnswers[currentSection]) ? 0.5 : 1 
            }}
          >
            {currentSection === sections.length - 1 ? 'Complete Lesson' : 'Next'}
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default LessonModal;