import React, { useState } from 'react';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Layers, Lock, Star, Code, Download, Play, Clock, Users } from 'lucide-react';

const TemplatesPage = () => {
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [paidTemplates, setPaidTemplates] = useState(new Set());
  const { createSession } = usePaymentContext();

  const templates = [
    {
      id: 1,
      name: 'NFT Marketplace',
      description: 'Complete marketplace for creating, buying, and selling NFTs with built-in royalty system.',
      category: 'marketplace',
      complexity: 'intermediate',
      estimatedTime: '2-3 hours',
      isPremium: false,
      price: null,
      features: [
        'NFT minting interface',
        'Buy/sell functionality',
        'Royalty distribution',
        'User profiles',
        'Search and filtering'
      ],
      techStack: ['React', 'Solidity', 'IPFS', 'Web3.js'],
      useCase: 'Digital art, collectibles, gaming items',
      demoUrl: 'https://example-nft-marketplace.com',
      downloadCount: 1250
    },
    {
      id: 2,
      name: 'Supply Chain Tracker',
      description: 'Track products from origin to consumer with QR code scanning and verification.',
      category: 'supply-chain',
      complexity: 'beginner',
      estimatedTime: '1-2 hours',
      isPremium: false,
      price: null,
      features: [
        'Product registration',
        'QR code generation',
        'Tracking interface',
        'Verification system',
        'Supply chain visualization'
      ],
      techStack: ['React', 'Solidity', 'QR.js', 'Web3.js'],
      useCase: 'Food safety, pharmaceuticals, luxury goods',
      demoUrl: 'https://example-supply-chain.com',
      downloadCount: 890
    },
    {
      id: 3,
      name: 'DeFi Lending Platform',
      description: 'Decentralized lending and borrowing platform with automated interest calculation.',
      category: 'defi',
      complexity: 'advanced',
      estimatedTime: '4-6 hours',
      isPremium: true,
      price: '$15',
      features: [
        'Lending pools',
        'Borrowing interface',
        'Interest calculation',
        'Collateral management',
        'Liquidation system'
      ],
      techStack: ['React', 'Solidity', 'OpenZeppelin', 'Compound Protocol'],
      useCase: 'Personal loans, business financing, yield farming',
      demoUrl: 'https://example-defi-lending.com',
      downloadCount: 567
    },
    {
      id: 4,
      name: 'Voting dApp',
      description: 'Transparent and secure voting system for organizations and communities.',
      category: 'governance',
      complexity: 'intermediate',
      estimatedTime: '2-3 hours',
      isPremium: true,
      price: '$8',
      features: [
        'Proposal creation',
        'Voting mechanism',
        'Results transparency',
        'Voter verification',
        'Time-bound voting'
      ],
      techStack: ['React', 'Solidity', 'Web3.js', 'MetaMask'],
      useCase: 'DAO governance, corporate voting, community decisions',
      demoUrl: 'https://example-voting-dapp.com',
      downloadCount: 445
    },
    {
      id: 5,
      name: 'Crowdfunding Platform',
      description: 'Blockchain-based crowdfunding with milestone-based fund release.',
      category: 'fundraising',
      complexity: 'intermediate',
      estimatedTime: '3-4 hours',
      isPremium: true,
      price: '$12',
      features: [
        'Campaign creation',
        'Milestone tracking',
        'Fund management',
        'Contributor dashboard',
        'Refund mechanism'
      ],
      techStack: ['React', 'Solidity', 'Web3.js', 'IPFS'],
      useCase: 'Startup funding, charity campaigns, product launches',
      demoUrl: 'https://example-crowdfunding.com',
      downloadCount: 723
    },
    {
      id: 6,
      name: 'Digital Identity Manager',
      description: 'Self-sovereign identity solution with verifiable credentials.',
      category: 'identity',
      complexity: 'advanced',
      estimatedTime: '5-7 hours',
      isPremium: true,
      price: '$20',
      features: [
        'Identity creation',
        'Credential issuance',
        'Verification system',
        'Privacy controls',
        'Integration APIs'
      ],
      techStack: ['React', 'Solidity', 'DID standards', 'Zero-knowledge proofs'],
      useCase: 'KYC/AML, academic credentials, professional licensing',
      demoUrl: 'https://example-identity-manager.com',
      downloadCount: 234
    }
  ];

  const categories = [
    { id: 'all', name: 'All Templates', count: templates.length },
    { id: 'marketplace', name: 'Marketplace', count: templates.filter(t => t.category === 'marketplace').length },
    { id: 'defi', name: 'DeFi', count: templates.filter(t => t.category === 'defi').length },
    { id: 'supply-chain', name: 'Supply Chain', count: templates.filter(t => t.category === 'supply-chain').length },
    { id: 'governance', name: 'Governance', count: templates.filter(t => t.category === 'governance').length },
    { id: 'fundraising', name: 'Fundraising', count: templates.filter(t => t.category === 'fundraising').length },
    { id: 'identity', name: 'Identity', count: templates.filter(t => t.category === 'identity').length }
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredTemplates = selectedCategory === 'all' 
    ? templates 
    : templates.filter(template => template.category === selectedCategory);

  const getComplexityColor = (complexity) => {
    switch (complexity) {
      case 'beginner': return '#10b981';
      case 'intermediate': return '#f59e0b';
      case 'advanced': return '#ef4444';
      default: return '#6b7280';
    }
  };

  const handlePurchase = async (template) => {
    try {
      await createSession();
      setPaidTemplates(prev => new Set([...prev, template.id]));
      alert(`Successfully purchased ${template.name}! You can now download the template.`);
    } catch (error) {
      console.error('Payment failed:', error);
      alert('Payment failed. Please try again.');
    }
  };

  const canDownload = (template) => {
    return !template.isPremium || paidTemplates.has(template.id);
  };

  const handleDownload = (template) => {
    if (canDownload(template)) {
      // Simulate download
      alert(`Downloading ${template.name} template...`);
    }
  };

  return (
    <div style={{ minHeight: '100vh', background: '#f9fafb', padding: '40px 0' }}>
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '60px' }}>
          <h1 style={{ fontSize: '36px', fontWeight: 'bold', color: '#1f2937', marginBottom: '16px' }}>
            Blockchain App Templates
          </h1>
          <p style={{ fontSize: '18px', color: '#6b7280', maxWidth: '600px', margin: '0 auto' }}>
            Kickstart your blockchain development with our customizable no-code templates. Build powerful dApps in hours, not months.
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

        {/* Templates Grid */}
        <div className="grid grid-2">
          {filteredTemplates.map((template) => (
            <div key={template.id} className="card" style={{ position: 'relative' }}>
              {/* Premium Badge */}
              {template.isPremium && (
                <div style={{
                  position: 'absolute',
                  top: '16px',
                  right: '16px',
                  background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                  color: 'white',
                  padding: '4px 12px',
                  borderRadius: '12px',
                  fontSize: '12px',
                  fontWeight: '600',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px'
                }}>
                  <Star size={12} />
                  PREMIUM
                </div>
              )}

              {/* Header */}
              <div style={{ marginBottom: '16px', paddingTop: template.isPremium ? '20px' : '0' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '12px' }}>
                  <span style={{
                    background: getComplexityColor(template.complexity),
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}>
                    {template.complexity}
                  </span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6b7280', fontSize: '14px' }}>
                    <Clock size={14} />
                    {template.estimatedTime}
                  </div>
                </div>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#1f2937', marginBottom: '8px' }}>
                  {template.name}
                </h3>
                <p style={{ color: '#6b7280', lineHeight: '1.5', marginBottom: '16px' }}>
                  {template.description}
                </p>
              </div>

              {/* Features */}
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                  Key Features:
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  {template.features.slice(0, 3).map((feature, index) => (
                    <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <div style={{ width: '4px', height: '4px', background: '#6366f1', borderRadius: '50%' }}></div>
                      <span style={{ color: '#6b7280', fontSize: '14px' }}>{feature}</span>
                    </div>
                  ))}
                  {template.features.length > 3 && (
                    <span style={{ color: '#6b7280', fontSize: '12px', marginLeft: '10px' }}>
                      +{template.features.length - 3} more features
                    </span>
                  )}
                </div>
              </div>

              {/* Tech Stack */}
              <div style={{ marginBottom: '20px' }}>
                <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                  Tech Stack:
                </h4>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                  {template.techStack.map((tech, index) => (
                    <span
                      key={index}
                      style={{
                        background: '#e0e7ff',
                        color: '#3730a3',
                        padding: '2px 8px',
                        borderRadius: '8px',
                        fontSize: '12px',
                        fontWeight: '500'
                      }}
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Stats */}
              <div style={{ 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                marginBottom: '20px',
                paddingTop: '16px',
                borderTop: '1px solid #e5e7eb'
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6b7280', fontSize: '14px' }}>
                  <Download size={14} />
                  {template.downloadCount}
                </div>
                {template.isPremium && (
                  <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#1f2937' }}>
                    {template.price}
                  </div>
                )}
              </div>

              {/* Actions */}
              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  onClick={() => setSelectedTemplate(template)}
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                >
                  <Play size={16} />
                  Preview
                </button>
                {template.isPremium && !paidTemplates.has(template.id) ? (
                  <button
                    onClick={() => handlePurchase(template)}
                    className="btn btn-premium"
                    style={{ flex: 1 }}
                  >
                    Buy {template.price}
                  </button>
                ) : (
                  <button
                    onClick={() => handleDownload(template)}
                    className="btn btn-primary"
                    style={{ flex: 1 }}
                  >
                    <Download size={16} />
                    Download
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredTemplates.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 20px' }}>
            <Layers size={48} color="#9ca3af" style={{ margin: '0 auto 20px' }} />
            <h3 style={{ fontSize: '20px', fontWeight: 'bold', color: '#374151', marginBottom: '8px' }}>
              No templates found
            </h3>
            <p style={{ color: '#6b7280' }}>
              Try selecting a different category to see more templates.
            </p>
          </div>
        )}
      </div>

      {/* Template Detail Modal */}
      {selectedTemplate && (
        <div className="modal-overlay" onClick={() => setSelectedTemplate(null)}>
          <div 
            className="modal" 
            onClick={(e) => e.stopPropagation()}
            style={{ maxWidth: '800px', maxHeight: '90vh' }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: 'bold', color: '#1f2937' }}>
                {selectedTemplate.name}
              </h2>
              <button
                onClick={() => setSelectedTemplate(null)}
                style={{ padding: '8px', border: 'none', background: 'none', cursor: 'pointer', borderRadius: '4px' }}
              >
                <Code size={20} />
              </button>
            </div>

            {/* Template Overview */}
            <div style={{ marginBottom: '24px' }}>
              <p style={{ color: '#6b7280', marginBottom: '20px', lineHeight: '1.6' }}>
                {selectedTemplate.description}
              </p>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                    Complexity Level
                  </h4>
                  <span style={{
                    background: getComplexityColor(selectedTemplate.complexity),
                    color: 'white',
                    padding: '4px 12px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: '600',
                    textTransform: 'uppercase'
                  }}>
                    {selectedTemplate.complexity}
                  </span>
                </div>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                    Estimated Time
                  </h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6b7280' }}>
                    <Clock size={16} />
                    {selectedTemplate.estimatedTime}
                  </div>
                </div>
                <div>
                  <h4 style={{ fontSize: '14px', fontWeight: '600', color: '#374151', marginBottom: '8px' }}>
                    Downloads
                  </h4>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: '#6b7280' }}>
                    <Users size={16} />
                    {selectedTemplate.downloadCount}
                  </div>
                </div>
              </div>
            </div>

            {/* Features List */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>
                All Features:
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '8px' }}>
                {selectedTemplate.features.map((feature, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ width: '6px', height: '6px', background: '#10b981', borderRadius: '50%' }}></div>
                    <span style={{ color: '#374151' }}>{feature}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Use Case */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>
                Ideal Use Cases:
              </h4>
              <p style={{ color: '#6b7280', lineHeight: '1.6' }}>
                {selectedTemplate.useCase}
              </p>
            </div>

            {/* Tech Stack */}
            <div style={{ marginBottom: '24px' }}>
              <h4 style={{ fontSize: '16px', fontWeight: 'bold', color: '#1f2937', marginBottom: '12px' }}>
                Technology Stack:
              </h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {selectedTemplate.techStack.map((tech, index) => (
                  <span
                    key={index}
                    style={{
                      background: '#e0e7ff',
                      color: '#3730a3',
                      padding: '6px 12px',
                      borderRadius: '8px',
                      fontSize: '14px',
                      fontWeight: '500'
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
              <button onClick={() => setSelectedTemplate(null)} className="btn btn-secondary">
                Close
              </button>
              <a
                href={selectedTemplate.demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary"
              >
                <Play size={16} />
                View Demo
              </a>
              {selectedTemplate.isPremium && !paidTemplates.has(selectedTemplate.id) ? (
                <button
                  onClick={() => handlePurchase(selectedTemplate)}
                  className="btn btn-premium"
                >
                  Buy Template {selectedTemplate.price}
                </button>
              ) : (
                <button
                  onClick={() => handleDownload(selectedTemplate)}
                  className="btn btn-primary"
                >
                  <Download size={16} />
                  Download Template
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TemplatesPage;