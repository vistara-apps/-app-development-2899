import React, { useState } from 'react';
import { Eye, Play, BookmarkPlus, ChevronRight } from 'lucide-react';

const VisualizerPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedUseCase, setSelectedUseCase] = useState(null);

  const categories = [
    { id: 'all', name: 'All Industries', count: 12 },
    { id: 'finance', name: 'Finance', count: 4 },
    { id: 'supply-chain', name: 'Supply Chain', count: 3 },
    { id: 'healthcare', name: 'Healthcare', count: 2 },
    { id: 'real-estate', name: 'Real Estate', count: 2 },
    { id: 'gaming', name: 'Gaming', count: 1 }
  ];

  const useCases = [
    {
      id: 1,
      title: 'Cross-Border Payments',
      category: 'finance',
      description: 'See how blockchain enables instant, low-cost international money transfers without traditional banking intermediaries.',
      complexity: 'beginner',
      estimatedTime: '5 min',
      participants: ['Sender', 'Receiver', 'Blockchain Network', 'Exchange'],
      steps: [
        'Sender initiates transfer with recipient details',
        'Transaction is broadcast to the blockchain network',
        'Network validators confirm the transaction',
        'Funds are transferred instantly to receiver',
        'Both parties receive confirmation'
      ],
      benefits: ['24/7 availability', 'Lower fees', 'Faster settlement', 'Transparent tracking'],
      realWorldExample: 'Ripple (XRP) for international banking'
    },
    {
      id: 2,
      title: 'Supply Chain Transparency',
      category: 'supply-chain',
      description: 'Track products from origin to consumer, ensuring authenticity and ethical sourcing.',
      complexity: 'intermediate',
      estimatedTime: '7 min',
      participants: ['Farmer/Producer', 'Manufacturer', 'Distributor', 'Retailer', 'Consumer'],
      steps: [
        'Producer registers product on blockchain',
        'Each stakeholder adds data at their stage',
        'Immutable record created for entire journey',
        'Consumer scans QR code to view history',
        'Verification of authenticity and quality'
      ],
      benefits: ['Prevent counterfeiting', 'Ensure quality', 'Ethical sourcing', 'Quick recalls'],
      realWorldExample: 'Walmart tracking food products'
    },
    {
      id: 3,
      title: 'Digital Identity Verification',
      category: 'finance',
      description: 'Secure, user-controlled digital identity system that eliminates the need for multiple passwords and accounts.',
      complexity: 'intermediate',
      estimatedTime: '6 min',
      participants: ['User', 'Identity Provider', 'Service Provider', 'Blockchain Network'],
      steps: [
        'User creates self-sovereign identity',
        'Identity is verified and stored on blockchain',
        'User grants permission to access services',
        'Service providers verify identity cryptographically',
        'Access granted without sharing personal data'
      ],
      benefits: ['User control', 'Privacy protection', 'Reduced fraud', 'Single sign-on'],
      realWorldExample: 'Estonia\'s e-Residency program'
    },
    {
      id: 4,
      title: 'Medical Records Management',
      category: 'healthcare',
      description: 'Secure, interoperable patient records that give patients control over their medical data.',
      complexity: 'advanced',
      estimatedTime: '8 min',
      participants: ['Patient', 'Doctor', 'Hospital', 'Insurance', 'Pharmacy'],
      steps: [
        'Patient medical data is encrypted and stored',
        'Patient controls access permissions',
        'Healthcare providers request access',
        'Authorized parties view relevant records',
        'Audit trail tracks all access attempts'
      ],
      benefits: ['Patient privacy', 'Data portability', 'Reduced errors', 'Emergency access'],
      realWorldExample: 'MedRec by MIT'
    },
    {
      id: 5,
      title: 'Property Ownership Records',
      category: 'real-estate',
      description: 'Immutable property records that prevent fraud and simplify ownership transfers.',
      complexity: 'intermediate',
      estimatedTime: '6 min',
      participants: ['Property Owner', 'Buyer', 'Government Registry', 'Bank', 'Notary'],
      steps: [
        'Property details recorded on blockchain',
        'Ownership transfers are digitally signed',
        'Smart contracts automate escrow process',
        'Government validates and updates registry',
        'New ownership is permanently recorded'
      ],
      benefits: ['Fraud prevention', 'Faster transfers', 'Lower costs', 'Transparent history'],
      realWorldExample: 'Dubai\'s blockchain property registry'
    },
    {
      id: 6,
      title: 'Carbon Credit Trading',
      category: 'finance',
      description: 'Transparent marketplace for carbon credits with verified environmental impact.',
      complexity: 'advanced',
      estimatedTime: '9 min',
      participants: ['Carbon Producer', 'Verifier', 'Trading Platform', 'Carbon Buyer', 'Regulator'],
      steps: [
        'Environmental project generates carbon credits',
        'Third-party verifies carbon reduction',
        'Credits are tokenized on blockchain',
        'Credits are listed on trading platform',
        'Buyers purchase and retire credits'
      ],
      benefits: ['Verified impact', 'Prevent double counting', 'Global marketplace', 'Regulatory compliance'],
      realWorldExample: 'Toucan Protocol'
    }
  ];

  const filteredUseCases = selectedCategory === 'all' 
    ? useCases 
    : useCases.filter(useCase => useCase.category === selectedCategory);

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'beginner': return '#10b981';
      case 'intermediate': return '#f59e0b';
      case 'advanced': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const handleStartVisualization = (useCase) => {
    setSelectedUseCase(useCase);
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', padding: '40px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
            Blockchain Use Case Visualizer
          </h1>
          <p style={{ fontSize: '18px', color: '#6b7280', maxWidth: '600px', margin: '0 auto' }}>
            Explore real-world blockchain applications through interactive visualizations. See how blockchain transforms different industries.
          </p>
        </div>

        {/* Category Filter */}
        <div style={{ marginBottom: '40px' }}>
          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap', justifyContent: 'center' }}>
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                style={{
                  padding: '12px 20px',
                  border: '2px solid',
                  borderColor: selectedCategory === category.id ? '#6366f1' : '#e5e7eb',
                  borderRadius: '25px',
                  background: selectedCategory === category.id ? '#6366f1' : 'white',
                  color: selectedCategory === category.id ? 'white' : '#374151',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.2s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                {category.name}
                <span style={{
                  background: selectedCategory === category.id ? 'rgba(255,255,255,0.2)' : '#f3f4f6',
                  color: selectedCategory === category.id ? 'white' : '#6b7280',
                  padding: '2px 8px',
                  borderRadius: '12px',
                  fontSize: '12px'
                }}>
                  {category.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Use Cases Grid */}
        <div className="grid grid-2">
          {filteredUseCases.map((useCase) => (
            <div key={useCase.id} className="card">
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{
                    background: getComplexityColor(useCase.complexity),
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}>
                    {useCase.complexity}
                  </span>
                  <span style={{ color: '#6b7280', fontSize: '14px' }}>
                    {useCase.estimatedTime}
                  </span>
                </div>
                <button
                  style={{
                    padding: '6px',
                    border: 'none',
                    background: '#f3f4f6',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    transition: 'background 0.2s ease'
                  }}
                  onMouseEnter={(e) => e.target.style.background = '#e5e7eb'}
                  onMouseLeave={(e) => e.target.style.background = '#f3f4f6'}
                >
                  <BookmarkPlus size={16} color="#6b7280" />
                </button>
              </div>

              {/* Content */}
              <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>
                {useCase.title}
              </h3>
              <p style={{ color: '#6b7280', marginBottom: '20px', lineHeight: '1.5' }}>
                {useCase.description}
              </p>

              {/* Participants Preview */}
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                  Key Participants:
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {useCase.participants.slice(0, 3).map((participant, index) => (
                    <span
                      key={index}
                      style={{
                        background: '#e0e7ff',
                        color: '#3730a3',
                        padding: '4px 8px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '500'
                      }}
                    >
                      {participant}
                    </span>
                  ))}
                  {useCase.participants.length > 3 && (
                    <span style={{
                      color: '#6b7280',
                      fontSize: '12px',
                      padding: '4px 8px'
                    }}>
                      +{useCase.participants.length - 3} more
                    </span>
                  )}
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleStartVisualization(useCase)}
                className="btn btn-primary"
                style={{ width: '100%' }}
              >
                <Play size={16} />
                Start Visualization
                <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredUseCases.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <Eye size={48} color="#9ca3af" style={{ margin: '0 auto 20px' }} />
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#374151', marginBottom: '8px' }}>
              No use cases found
            </h3>
            <p style={{ color: '#6b7280' }}>
              Try selecting a different category to see more blockchain applications.
            </p>
          </div>
        )}
      </div>

      {/* Visualization Modal */}
      {selectedUseCase && (
        <div className="modal-overlay" onClick={() => setSelectedUseCase(null)}>
          <div 
            className="modal" 
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '900px', maxHeight: '90vh' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
                {selectedUseCase.title}
              </h2>
              <button
                onClick={() => setSelectedUseCase(null)}
                style={{ padding: '8px', border: 'none', background: 'none', cursor: 'pointer', borderRadius: '4px' }}
              >
                <Eye size={20} />
              </button>
            </div>

            {/* Visualization Content */}
            <div style={{ marginBottom: '32px' }}>
              <div style={{
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                borderRadius: '12px',
                padding: '40px',
                textAlign: 'center',
                color: 'white',
                marginBottom: '24px'
              }}>
                <Eye size={64} style={{ margin: '0 auto 20px' }} />
                <h3 style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '12px' }}>
                  Interactive Visualization
                </h3>
                <p style={{ opacity: 0.9, marginBottom: '20px' }}>
                  {selectedUseCase.description}
                </p>
                <div style={{ display: 'flex', gap: '16px', justifyContent: 'center', flexWrap: 'wrap' }}>
                  <span style={{ background: 'rgba(255,255,255,0.2)', padding: '8px 16px', borderRadius: '20px' }}>
                    {selectedUseCase.complexity} Level
                  </span>
                  <span style={{ background: 'rgba(255,255,255,0.2)', padding: '8px 16px', borderRadius: '20px' }}>
                    {selectedUseCase.estimatedTime}
                  </span>
                </div>
              </div>

              {/* Process Steps */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
                  Process Flow:
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {selectedUseCase.steps.map((step, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <div style={{
                        width: '24px',
                        height: '24px',
                        background: '#6366f1',
                        color: 'white',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontSize: '12px',
                        fontWeight: 'bold',
                        flexShrink: 0
                      }}>
                        {index + 1}
                      </div>
                      <span style={{ color: '#374151' }}>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Benefits */}
              <div style={{ marginBottom: '24px' }}>
                <h4 style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
                  Key Benefits:
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '12px' }}>
                  {selectedUseCase.benefits.map((benefit, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%' }}></div>
                      <span style={{ color: '#374151' }}>{benefit}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Real World Example */}
              <div style={{
                background: '#f0f9ff',
                border: '1px solid #bae6fd',
                borderRadius: '8px',
                padding: '16px'
              }}>
                <h4 style={{ fontSize: '16px', fontWeight: 'bold', color: '#0c4a6e', marginBottom: '8px' }}>
                  Real-World Example:
                </h4>
                <p style={{ color: '#0369a1' }}>{selectedUseCase.realWorldExample}</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button onClick={() => setSelectedUseCase(null)} className="btn btn-secondary">
                Close
              </button>
              <button className="btn btn-primary">
                Save to Projects
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default VisualizerPage;