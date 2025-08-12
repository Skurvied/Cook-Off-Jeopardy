import React, { useState, useEffect } from 'react';
import { Modal, Button, Input, Radio, Space, Typography, Badge, Tag, Progress, message, Card } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined, ThunderboltOutlined, BulbOutlined, LinkOutlined, BookOutlined } from '@ant-design/icons';
import type { Clue, ResourceLink } from '../types';

const { Title, Paragraph } = Typography;

interface ClueModalProps {
  clue: Clue | null;
  visible: boolean;
  onClose: () => void;
  onAnswer: (correct: boolean, points: number) => void;
  resources?: ResourceLink[];
}

const ClueModal: React.FC<ClueModalProps> = ({ 
  clue, 
  visible, 
  onClose, 
  onAnswer,
  resources = [] 
}) => {
  const [userAnswer, setUserAnswer] = useState('');
  const [showAnswer, setShowAnswer] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);

  useEffect(() => {
    if (visible && !answered) {
      const timer = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            handleTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [visible, answered]);

  const handleTimeUp = () => {
    if (!answered && clue) {
      message.warning('Time\'s up!');
      setShowAnswer(true);
      setAnswered(true);
      setIsCorrect(false);
      const pointValue = clue.isDailyDouble ? clue.points * 2 : clue.points;
      onAnswer(false, -pointValue);
    }
  };

  const handleSubmit = () => {
    if (!clue || answered) return;
    
    let correct = false;
    
    if (clue.type === 'mc') {
      correct = selectedOption === clue.correctOptionIndex;
    } else {
      const normalizedUserAnswer = userAnswer.toLowerCase().trim();
      const normalizedCorrectAnswer = clue.answer.toLowerCase();
      correct = normalizedUserAnswer.includes(normalizedCorrectAnswer) ||
                normalizedCorrectAnswer.includes(normalizedUserAnswer);
    }
    
    setIsCorrect(correct);
    setShowAnswer(true);
    setAnswered(true);
    const pointValue = clue.isDailyDouble ? clue.points * 2 : clue.points;
    onAnswer(correct, correct ? pointValue : -pointValue);
    
    if (correct) {
      message.success('Correct! Great job!');
    } else {
      message.error('Not quite right, but keep learning!');
    }
  };

  const handleClose = () => {
    setUserAnswer('');
    setSelectedOption(null);
    setShowAnswer(false);
    setAnswered(false);
    setIsCorrect(false);
    setTimeLeft(30);
    onClose();
  };

  if (!clue) return null;

  return (
    <Modal
      title={
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
          <Space>
            {clue.isDailyDouble && (
              <Badge 
                count={
                  <Space>
                    <ThunderboltOutlined />
                    <span>DAILY DOUBLE!</span>
                  </Space>
                } 
                style={{ 
                  backgroundColor: '#FFD700', 
                  color: '#000',
                  fontSize: '14px',
                  padding: '2px 8px',
                  borderRadius: '4px',
                  fontWeight: 'bold'
                }} 
              />
            )}
            {!showAnswer && (
              <Progress 
                percent={Math.round((timeLeft / 30) * 100)} 
                showInfo={false}
                strokeColor={timeLeft > 10 ? '#1890ff' : '#ff4d4f'}
                style={{ width: 100 }}
              />
            )}
          </Space>
          <Space>
            {!showAnswer && (
              <Tag color={timeLeft > 10 ? 'blue' : 'red'}>
                {timeLeft}s
              </Tag>
            )}
            <Tag color="gold" style={{ fontSize: '16px', padding: '4px 12px' }}>
              ${clue.isDailyDouble ? clue.points * 2 : clue.points}
            </Tag>
          </Space>
        </div>
      }
      open={visible}
      onCancel={handleClose}
      footer={null}
      width={700}
      className="clue-modal"
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <div className="clue-prompt">
          <Title level={3}>{clue.prompt}</Title>
        </div>

        {!showAnswer && (
          <>
            {clue.type === 'mc' && clue.options ? (
              <Radio.Group 
                onChange={(e) => setSelectedOption(e.target.value)}
                value={selectedOption}
                style={{ width: '100%' }}
              >
                <Space direction="vertical" style={{ width: '100%' }}>
                  {clue.options.map((option, index) => (
                    <Radio key={index} value={index}>
                      {option}
                    </Radio>
                  ))}
                </Space>
              </Radio.Group>
            ) : (
              <Input
                placeholder="Enter your answer (e.g., 'What is...')"
                value={userAnswer}
                onChange={(e) => setUserAnswer(e.target.value)}
                onPressEnter={handleSubmit}
                size="large"
              />
            )}
            
            <Button 
              type="primary" 
              onClick={handleSubmit}
              disabled={clue.type === 'mc' ? selectedOption === null : !userAnswer}
              block
              size="large"
            >
              Submit Answer
            </Button>
          </>
        )}

        {showAnswer && (
          <div className={`answer-reveal ${isCorrect ? 'correct' : 'incorrect'}`}>
            <Space direction="vertical" size="large" style={{ width: '100%' }}>
              <div style={{ textAlign: 'center' }}>
                {isCorrect ? (
                  <CheckCircleOutlined style={{ fontSize: 48, color: '#52c41a' }} />
                ) : (
                  <CloseCircleOutlined style={{ fontSize: 48, color: '#ff4d4f' }} />
                )}
                <Title level={3} style={{ marginTop: 16 }}>
                  {isCorrect ? 'Excellent!' : 'Not Quite!'}
                </Title>
              </div>
              
              <div>
                <Title level={4} type="success">
                  Correct Answer:
                </Title>
                <Paragraph strong style={{ fontSize: '18px' }}>
                  {clue.answer}
                </Paragraph>
              </div>
              
              {clue.rationale && (
                <Card 
                  size="small"
                  style={{ 
                    background: 'rgba(250, 173, 20, 0.08)',
                    border: '1px solid rgba(250, 173, 20, 0.3)'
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
                    {clue.rationale}
                  </div>
                </Card>
              )}

              
              {clue.resourceIds && clue.resourceIds.length > 0 && (
                <Card 
                  size="small"
                  style={{ 
                    background: 'rgba(64, 150, 255, 0.08)',
                    border: '1px solid rgba(64, 150, 255, 0.3)'
                  }}
                  title={
                    <Space>
                      <BookOutlined style={{ color: '#4096ff' }} />
                      <span style={{ color: '#ffffff' }}>Learn More</span>
                    </Space>
                  }
                >
                  <Space direction="vertical" style={{ width: '100%' }} size="small">
                    {clue.resourceIds.map(resourceId => {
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
              
              <Button 
                type="primary" 
                onClick={handleClose}
                block
                size="large"
                icon={<CheckCircleOutlined />}
              >
                Continue to Next Question
              </Button>
            </Space>
          </div>
        )}
      </Space>
    </Modal>
  );
};

export default ClueModal;