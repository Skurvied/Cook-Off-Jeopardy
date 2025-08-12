import React from 'react';
import { Card, Typography } from 'antd';
import type { Category, Clue } from '../types';
import ClueCard from './ClueCard';

const { Title } = Typography;

interface GameBoardProps {
  categories: Category[];
  onClueSelect: (clue: Clue) => void;
  playedClues: Set<string>;
  onFinalJeopardy: () => void;
}

const GameBoard: React.FC<GameBoardProps> = ({ 
  categories, 
  onClueSelect, 
  playedClues,
  onFinalJeopardy 
}) => {
  const allCluesPlayed = categories.every(cat => 
    cat.clues.every(clue => playedClues.has(clue.id))
  );

  return (
    <div className="game-board">
      <div className="categories-grid">
        {categories.map((category) => (
          <div key={category.id} className="category-column">
            <div className="category-header">
              <Title level={4} className="category-title">
                {category.title}
              </Title>
            </div>
            {category.clues.map((clue) => (
              <ClueCard
                key={clue.id}
                clue={clue}
                onSelect={onClueSelect}
                isPlayed={playedClues.has(clue.id)}
              />
            ))}
          </div>
        ))}
      </div>
      {allCluesPlayed && (
        <div className="final-jeopardy-trigger">
          <Card 
            hoverable 
            onClick={onFinalJeopardy}
            className="final-jeopardy-card"
          >
            <Title level={2}>FINAL JEOPARDY!</Title>
          </Card>
        </div>
      )}
    </div>
  );
};

export default GameBoard;