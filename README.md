# Pikmin Science Tracker

A fun, Pikmin-themed educational web app for elementary science learning. Built for two students:
- **Matias (Grade 3)** - Weather Commander
- **Anita (Grade 1)** - Sky Explorer

## Features

### Matias (Grade 3)
| Tab | Description |
|-----|-------------|
| **Track** | Log daily weather: date, high/low temps, weather type |
| **Graph** | Visual bar graph of weather types + temp statistics |
| **Climate** | Learn about climate zones (Tropical, Desert, Temperate, Polar) |
| **I Can** | Quiz with 4 learning standards (20 questions total) |

**Learning Standards:**
- 3-ESS2-1: Weather Tables & Graphs
- 3-ESS2-2: Climate Zones
- 3-ESS3-1: Extreme Weather Safety
- 3-PS2-1: Forces & Motion

### Anita (Grade 1)
| Tab | Description |
|-----|-------------|
| **Track** | Log sunrise/sunset times, auto-calculates daylight hours |
| **Shadow** | Shadow investigation activity guide |
| **Pattern** | Visualize daylight data and identify patterns |
| **I Can** | Quiz with 2 learning standards (16 questions total) |

**Learning Standards:**
- 1-ESS1-1: Sky Patterns
- 1-ESS1-2: Daylight Tracking

### Shared Features
- Daily quiz challenges with streak tracking
- Progress tracking per learning standard
- localStorage persistence (data survives browser refresh)
- Celebration animations for correct answers
- Parent reset button on home screen
- Mobile-friendly responsive design

## Tech Stack

- **React 18** - UI framework
- **Vite** - Build tool and dev server
- **Tailwind CSS 3** - Styling
- **localStorage** - Data persistence

## Getting Started

### Prerequisites
- Node.js 18+
- npm

### Installation

```bash
# Navigate to project
cd ~/projects/pikmin-science-tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

### Access the App

| Device | URL |
|--------|-----|
| This computer | http://localhost:3000 |
| Other devices on network | http://[YOUR-IP]:3000 |

Find your IP address:
```bash
hostname -I
# or
ip addr show | grep "inet " | grep -v 127.0.0.1
```

## Project Structure

```
pikmin-science-tracker/
├── index.html          # HTML entry point
├── package.json        # Dependencies and scripts
├── vite.config.js      # Vite configuration (network access)
├── tailwind.config.js  # Tailwind CSS configuration
├── postcss.config.js   # PostCSS configuration
├── src/
│   ├── main.jsx        # React entry point
│   ├── index.css       # Tailwind imports
│   └── App.jsx         # Main application (all components)
├── README.md           # This file
└── CLAUDE.md           # AI assistant instructions
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server on port 3000 |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

## Data Storage

All data is stored in browser localStorage:

| Key | Description |
|-----|-------------|
| `pikmin-science-matias` | Matias's weather entries, quiz progress, streaks |
| `pikmin-science-anita` | Anita's daylight entries, quiz progress, streaks |

Data persists across browser sessions. Use the "Parent: Reset All Data" button on the home screen to clear everything.

## Customization

### Adding Quiz Questions

Quiz questions are defined in `src/App.jsx` in the `matiasQuizData` and `anitaQuizData` objects. Each question has:

```javascript
{
  standardId: '3-ESS2-1',           // Links to a learning standard
  question: 'Question text here?',
  options: ['A', 'B', 'C', 'D'],    // 4 answer choices
  correct: 1,                       // Index of correct answer (0-3)
  explanation: 'Why this is right',
  difficulty: 2,                    // 1-3 scale
}
```

### Changing Colors

The app uses Tailwind CSS color classes. Main theme colors:
- Matias: `red-400`, `orange-500`
- Anita: `pink-400`, `purple-500`
- Home: `green-400`, `emerald-600`

### Modifying Pikmin Characters

The `Pikmin` component in `App.jsx` renders SVG characters. Available colors:
- red, yellow, blue, purple, pink, white, rock

## Troubleshooting

### App won't start
```bash
# Clear node_modules and reinstall
rm -rf node_modules
npm install
npm run dev
```

### Can't access from other devices
1. Ensure devices are on the same WiFi network
2. Check firewall isn't blocking port 3000
3. Verify the IP address is correct

### Data not saving
- Check browser allows localStorage
- Try a different browser
- Clear browser cache and retry

## License

Personal educational use.
