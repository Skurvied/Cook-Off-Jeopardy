# Cook-Smart Jeopardy

An interactive Jeopardy game designed to teach college students essential cooking skills and nutrition knowledge using the Health Belief Model framework.

## Features

- **5 Educational Categories**: Covering perceived susceptibility, severity, benefits, barriers, and practical cooking skills
- **Multiple Choice Questions**: All questions are now in multiple choice format for easier gameplay
- **Daily Doubles**: Random bonus questions that double your points
- **Final Jeopardy**: Test your knowledge with a final wager round
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Educational Content**: Each answer includes learning rationales and resource links

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd jeopardy
```

2. Install dependencies:
```bash
yarn install
```

3. Start the development server:
```bash
yarn dev
```

4. Open your browser and navigate to `http://localhost:5173`

## Building for Production

To create a production build:

```bash
yarn build
```

The built files will be in the `dist` directory.

## Deployment

### Netlify

1. Build the project: `yarn build`
2. Deploy the `dist` folder to Netlify

### Vercel

1. Import your GitHub repository to Vercel
2. Set the build command to `yarn build`
3. Set the output directory to `dist`

### GitHub Pages

1. Install gh-pages: `yarn add -D gh-pages`
2. Add to package.json scripts: `"deploy": "yarn build && gh-pages -d dist"`
3. Run: `yarn deploy`

## Technologies Used

- React 19 with TypeScript
- Vite for build tooling
- Ant Design (antd) for UI components
- CSS with custom styling

## Game Structure

The game includes questions from 5 categories based on the Health Belief Model:
- **Perceived Susceptibility**: Understanding health risks
- **Perceived Severity**: Recognizing serious consequences
- **Perceived Benefits**: Learning positive outcomes
- **Perceived Barriers**: Overcoming obstacles
- **Cooking Skills 101**: Practical cooking knowledge

## License

This project is for educational purposes.