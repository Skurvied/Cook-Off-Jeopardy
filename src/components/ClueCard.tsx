import React from 'react';
import { Card, Typography } from 'antd';
import type { Clue } from '../types';

const { Title } = Typography;

interface ClueCardProps {
  clue: Clue;
  onSelect: (clue: Clue) => void;
  isPlayed: boolean;
}

const ClueCard: React.FC<ClueCardProps> = ({ 
  clue, 
  onSelect, 
  isPlayed 
}) => {
  const handleClick = () => {
    if (!isPlayed) {
      onSelect(clue);
    }
  };

  return (
    <Card
      hoverable={!isPlayed}
      onClick={handleClick}
      className={`clue-card ${isPlayed ? 'played' : ''} ${clue.isDailyDouble ? 'daily-double' : ''}`}
      style={{ 
        cursor: isPlayed ? 'default' : 'pointer',
        opacity: isPlayed ? 0.3 : 1 
      }}
    >
      <Title level={3} className="clue-value">
        ${clue.points}
      </Title>
    </Card>
  );
};

export default ClueCard;