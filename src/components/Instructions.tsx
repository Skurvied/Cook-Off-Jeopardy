import React from 'react';
import { Drawer, Typography, Space, Divider, List } from 'antd';
import { 
  QuestionCircleOutlined, 
  TrophyOutlined, 
  DollarOutlined,
  CheckCircleOutlined,
  BulbOutlined,
  ThunderboltOutlined
} from '@ant-design/icons';

const { Title, Paragraph, Text } = Typography;

interface InstructionsProps {
  visible: boolean;
  onClose: () => void;
}

const Instructions: React.FC<InstructionsProps> = ({ visible, onClose }) => {
  const gameRules = [
    {
      icon: <QuestionCircleOutlined />,
      title: 'Choose a Question',
      description: 'Click on any dollar amount to reveal a cooking or health-related clue'
    },
    {
      icon: <BulbOutlined />,
      title: 'Question Types',
      description: 'Some clues are multiple choice, others require you to type your answer in Jeopardy format'
    },
    {
      icon: <DollarOutlined />,
      title: 'Scoring',
      description: 'Correct answers add points to your score, incorrect answers deduct points'
    },
    {
      icon: <ThunderboltOutlined />,
      title: 'Daily Double',
      description: 'Look for golden cards - wager up to your current score or $1000 (whichever is higher)'
    },
    {
      icon: <TrophyOutlined />,
      title: 'Final Jeopardy',
      description: 'After completing the board, make your final wager on one last challenging question'
    }
  ];

  const tips = [
    'For open-ended questions, phrase your answer as "What is...?" or "Who is...?"',
    'Multiple choice questions will show 4 options - click the correct one',
    'Read the educational rationale after each answer to learn key concepts',
    'Daily Doubles appear randomly - bet wisely!',
    'Resources are provided throughout for deeper learning'
  ];

  return (
    <Drawer
      title={
        <Space>
          <QuestionCircleOutlined />
          <span>How to Play</span>
        </Space>
      }
      placement="left"
      onClose={onClose}
      open={visible}
      width={400}
      className="instructions-drawer"
    >
      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        <div>
          <Title level={4}>Welcome to Cook-Smart Jeopardy!</Title>
          <Paragraph>
            Test your cooking knowledge and learn essential culinary skills 
            designed specifically for college students. This game uses the 
            Health Belief Model to make learning about cooking fun and engaging!
          </Paragraph>
        </div>

        <Divider />

        <div>
          <Title level={5}>Game Rules</Title>
          <List
            itemLayout="horizontal"
            dataSource={gameRules}
            renderItem={(item) => (
              <List.Item>
                <List.Item.Meta
                  avatar={
                    <div style={{ 
                      fontSize: '24px', 
                      color: '#1890ff',
                      width: '32px',
                      textAlign: 'center'
                    }}>
                      {item.icon}
                    </div>
                  }
                  title={<Text strong>{item.title}</Text>}
                  description={item.description}
                />
              </List.Item>
            )}
          />
        </div>

        <Divider />

        <div>
          <Title level={5}>
            <BulbOutlined /> Pro Tips
          </Title>
          <List
            size="small"
            dataSource={tips}
            renderItem={(tip) => (
              <List.Item>
                <Space>
                  <CheckCircleOutlined style={{ color: '#52c41a' }} />
                  <Text>{tip}</Text>
                </Space>
              </List.Item>
            )}
          />
        </div>

      </Space>
    </Drawer>
  );
};

export default Instructions;