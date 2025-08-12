import React, { useState } from 'react';
import { Modal, Button, Input, Typography, Space, InputNumber, Tag, Card } from 'antd';
import { BookOutlined, LinkOutlined, BulbOutlined } from '@ant-design/icons';
import type { FinalJeopardy as FinalJeopardyType, ResourceLink } from '../types';

const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;

interface FinalJeopardyProps {
  finalJeopardy: FinalJeopardyType;
  visible: boolean;
  currentScore: number;
  onClose: () => void;
  onWager: (wager: number, correct: boolean) => void;
  resources?: ResourceLink[];
}

const FinalJeopardy: React.FC<FinalJeopardyProps> = ({ 
  finalJeopardy, 
  visible, 
  currentScore,
  onClose, 
  onWager,
  resources = [] 
}) => {
  const [wager, setWager] = useState(0);
  const [userAnswer, setUserAnswer] = useState('');
  const [showPrompt, setShowPrompt] = useState(false);
  const [showAnswer, setShowAnswer] = useState(false);
  const [answered, setAnswered] = useState(false);

  const maxWager = Math.max(currentScore, 1000);

  const handleWagerSubmit = () => {
    setShowPrompt(true);
  };

  const handleAnswerSubmit = () => {
    const normalizedUserAnswer = userAnswer.toLowerCase().trim();
    const normalizedCorrectAnswer = finalJeopardy.answer.toLowerCase();
    const isCorrect = normalizedUserAnswer.includes(normalizedCorrectAnswer) ||
                      normalizedCorrectAnswer.includes(normalizedUserAnswer);
    
    setShowAnswer(true);
    setAnswered(true);
    onWager(wager, isCorrect);
  };

  const handleClose = () => {
    setWager(0);
    setUserAnswer('');
    setShowPrompt(false);
    setShowAnswer(false);
    setAnswered(false);
    onClose();
  };

  return (
    <Modal
      title={
        <Title level={2} style={{ textAlign: 'center', color: '#1890ff' }}>
          FINAL JEOPARDY!
        </Title>
      }
      open={visible}
      onCancel={handleClose}
      footer={null}
      width={800}
      className="final-jeopardy-modal"
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {!showPrompt && (
          <>
            <div style={{ textAlign: 'center' }}>
              <Title level={4}>Category: {finalJeopardy.construct}</Title>
              <Paragraph>
                <Text strong>Your current score: ${currentScore}</Text>
              </Paragraph>
              <Paragraph>
                Maximum wager: ${maxWager}
              </Paragraph>
            </div>
            
            <InputNumber
              min={0}
              max={maxWager}
              value={wager}
              onChange={(value) => setWager(value || 0)}
              formatter={(value) => value ? `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',') : ''}
              parser={(value) => (value ? parseFloat(value.replace(/\$\s?|(,*)/g, '')) : 0) as any}
              style={{ width: '100%' }}
              size="large"
              placeholder="Enter your wager"
            />
            
            <Button 
              type="primary" 
              onClick={handleWagerSubmit}
              disabled={wager === 0}
              block
              size="large"
            >
              Lock In Wager
            </Button>
          </>
        )}

        {showPrompt && !showAnswer && (
          <>
            <div style={{ textAlign: 'center' }}>
              <Tag color="gold" style={{ fontSize: '16px', padding: '4px 12px' }}>
                Wager: ${wager}
              </Tag>
            </div>
            
            <div className="final-prompt">
              <Title level={3}>{finalJeopardy.prompt}</Title>
            </div>
            
            <TextArea
              placeholder="Enter your answer (e.g., 'What is...')"
              value={userAnswer}
              onChange={(e) => setUserAnswer(e.target.value)}
              rows={4}
              size="large"
            />
            
            <Button 
              type="primary" 
              onClick={handleAnswerSubmit}
              disabled={!userAnswer}
              block
              size="large"
            >
              Submit Final Answer
            </Button>
          </>
        )}

        {showAnswer && (
          <div className="answer-reveal">
            <Title level={4} type="success">
              Correct Answer:
            </Title>
            <Paragraph strong>{finalJeopardy.answer}</Paragraph>
            
            {finalJeopardy.rationale && (
              <Card 
                size="small"
                style={{ 
                  background: 'rgba(250, 173, 20, 0.08)',
                  border: '1px solid rgba(250, 173, 20, 0.3)',
                  marginTop: 16
                }}
                title={
                  <Space>
                    <BulbOutlined style={{ color: '#faad14' }} />
                    <span style={{ color: '#ffffff' }}>Learning Point</span>
                  </Space>
                }
              >
                <div style={{ 
                  padding: '8px',
                  color: 'rgba(255, 255, 255, 0.85)',
                  fontSize: '15px',
                  lineHeight: '1.6'
                }}>
                  {finalJeopardy.rationale}
                </div>
              </Card>
            )}
            
            {finalJeopardy.resourceIds && finalJeopardy.resourceIds.length > 0 && (
              <Card 
                size="small"
                style={{ 
                  background: 'rgba(64, 150, 255, 0.08)',
                  border: '1px solid rgba(64, 150, 255, 0.3)',
                  marginTop: 16
                }}
                title={
                  <Space>
                    <BookOutlined style={{ color: '#4096ff' }} />
                    <span style={{ color: '#ffffff' }}>Learn More</span>
                  </Space>
                }
              >
                <Space direction="vertical" style={{ width: '100%' }} size="small">
                  {finalJeopardy.resourceIds.map(resourceId => {
                    const resource = resources.find(r => r.id === resourceId);
                    if (!resource) return null;
                    return (
                      <a 
                        key={resource.id}
                        href={resource.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={{ 
                          display: 'flex',
                          alignItems: 'center',
                          gap: '8px',
                          padding: '8px 12px',
                          background: 'rgba(255, 255, 255, 0.05)',
                          borderRadius: '6px',
                          color: '#4096ff',
                          textDecoration: 'none',
                          transition: 'all 0.3s',
                          border: '1px solid transparent'
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.background = 'rgba(64, 150, 255, 0.15)';
                          e.currentTarget.style.borderColor = 'rgba(64, 150, 255, 0.5)';
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                          e.currentTarget.style.borderColor = 'transparent';
                        }}
                      >
                        <LinkOutlined />
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 500 }}>{resource.title}</div>
                          {resource.note && (
                            <div style={{ fontSize: '12px', color: 'rgba(255, 255, 255, 0.65)', marginTop: '2px' }}>
                              {resource.note}
                            </div>
                          )}
                        </div>
                      </a>
                    );
                  })}
                </Space>
              </Card>
            )}
            
            <div style={{ textAlign: 'center', marginTop: 24 }}>
              <Title level={3}>
                {answered ? 
                  `You ${userAnswer.toLowerCase().includes(finalJeopardy.answer.toLowerCase()) ? 'won' : 'lost'} $${wager}!` 
                  : 'Game Over!'}
              </Title>
            </div>
            
            <Button 
              type="primary" 
              onClick={handleClose}
              block
              size="large"
              style={{ marginTop: 16 }}
            >
              Finish Game
            </Button>
          </div>
        )}
      </Space>
    </Modal>
  );
};

export default FinalJeopardy;