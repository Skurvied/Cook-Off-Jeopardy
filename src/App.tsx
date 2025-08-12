import { useState } from 'react';
import { Layout, Typography, Button, Space, Card, Statistic, ConfigProvider, theme } from 'antd';
import { TrophyOutlined, ReloadOutlined, QuestionCircleOutlined } from '@ant-design/icons';
import GameBoard from './components/GameBoard';
import ClueModal from './components/ClueModal';
import FinalJeopardy from './components/FinalJeopardy';
import Instructions from './components/Instructions';
import type { GamePack, Clue } from './types';
import gameData from './questions_v2.json';
import './App.css';

const { Header, Content } = Layout;
const { Title } = Typography;

function App() {
  // Function to randomly select a Daily Double
  const selectDailyDouble = (data: GamePack): GamePack => {
    const newData = JSON.parse(JSON.stringify(data)); // Deep clone
    
    // Remove any existing Daily Doubles
    newData.categories.forEach((category: any) => {
      category.clues.forEach((clue: any) => {
        delete clue.isDailyDouble;
      });
    });
    
    // Randomly select a category and clue for Daily Double
    const randomCategoryIndex = Math.floor(Math.random() * newData.categories.length);
    const randomClueIndex = Math.floor(Math.random() * newData.categories[randomCategoryIndex].clues.length);
    
    // Set the Daily Double
    newData.categories[randomCategoryIndex].clues[randomClueIndex].isDailyDouble = true;
    
    return newData;
  };

  const [gameState, setGameState] = useState<GamePack>(() => selectDailyDouble(gameData as GamePack));
  const [score, setScore] = useState(0);
  const [playedClues, setPlayedClues] = useState<Set<string>>(new Set());
  const [selectedClue, setSelectedClue] = useState<Clue | null>(null);
  const [showClueModal, setShowClueModal] = useState(false);
  const [showFinalJeopardy, setShowFinalJeopardy] = useState(false);
  const [gameComplete, setGameComplete] = useState(false);
  const [showInstructions, setShowInstructions] = useState(false);

  const handleClueSelect = (clue: Clue) => {
    setSelectedClue(clue);
    setShowClueModal(true);
  };

  const handleAnswer = (_correct: boolean, points: number) => {
    setScore(prevScore => prevScore + points);
    if (selectedClue) {
      setPlayedClues(prev => new Set([...prev, selectedClue.id]));
    }
  };

  const handleClueModalClose = () => {
    setShowClueModal(false);
    setSelectedClue(null);
  };

  const handleFinalJeopardy = () => {
    setShowFinalJeopardy(true);
  };

  const handleFinalWager = (wager: number, correct: boolean) => {
    const finalScore = correct ? score + wager : score - wager;
    setScore(finalScore);
    setGameComplete(true);
  };

  const handleFinalClose = () => {
    setShowFinalJeopardy(false);
  };

  const resetGame = () => {
    setScore(0);
    setPlayedClues(new Set());
    setSelectedClue(null);
    setShowClueModal(false);
    setShowFinalJeopardy(false);
    setGameComplete(false);
    // Select a new random Daily Double for the new game
    setGameState(selectDailyDouble(gameData as GamePack));
  };

  return (
    <ConfigProvider
      theme={{
        algorithm: theme.darkAlgorithm,
        token: {
          colorPrimary: '#4096ff',
          borderRadius: 8,
          fontSize: 16,
        },
      }}
    >
      <Layout className="app-layout">
      <Header className="app-header">
        <div className="header-content">
          <Title level={2} className="game-title">
            {gameState.meta.title}
          </Title>
          <div className="header-controls">
            <Card className="score-card">
              <Statistic
                title="Score"
                value={Math.abs(score)}
                prefix={score >= 0 ? '$' : '-$'}
                valueStyle={{ 
                  color: score >= 0 ? '#52c41a' : '#ff4d4f',
                  fontSize: '28px',
                  fontWeight: 'bold'
                }}
              />
            </Card>
            <Space>
              <Button 
                icon={<QuestionCircleOutlined />} 
                onClick={() => setShowInstructions(true)}
                type="default"
                size="large"
              >
                How to Play
              </Button>
              <Button 
                icon={<ReloadOutlined />} 
                onClick={resetGame}
                type="primary"
                size="large"
              >
                New Game
              </Button>
            </Space>
          </div>
        </div>
      </Header>

      <Content className="app-content">
        {gameComplete ? (
          <div className="game-complete">
            <Card className="completion-card">
              <Space direction="vertical" align="center" size="large">
                <TrophyOutlined style={{ fontSize: '64px', color: '#faad14' }} />
                <Title level={2}>Game Complete!</Title>
                <Title level={3}>Final Score: ${score}</Title>
                <Button 
                  type="primary" 
                  size="large" 
                  onClick={resetGame}
                  icon={<ReloadOutlined />}
                >
                  Play Again
                </Button>
              </Space>
            </Card>
          </div>
        ) : (
          <GameBoard
            categories={gameState.categories}
            onClueSelect={handleClueSelect}
            playedClues={playedClues}
            onFinalJeopardy={handleFinalJeopardy}
          />
        )}

        <ClueModal
          clue={selectedClue}
          visible={showClueModal}
          onClose={handleClueModalClose}
          onAnswer={handleAnswer}
          resources={gameState.resources}
        />

        <FinalJeopardy
          finalJeopardy={gameState.finalJeopardy}
          visible={showFinalJeopardy}
          currentScore={score}
          onClose={handleFinalClose}
          onWager={handleFinalWager}
          resources={gameState.resources}
        />

        <Instructions
          visible={showInstructions}
          onClose={() => setShowInstructions(false)}
        />
      </Content>
    </Layout>
    </ConfigProvider>
  );
}

export default App;