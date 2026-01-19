# CLAUDE.md - AI Assistant Instructions

This file provides context for AI assistants working on this project.

## Project Overview

Pikmin Science Tracker is an educational React app for two elementary students:
- **Matias (Grade 3)**: Weather tracking, climate zones, forces & motion
- **Anita (Grade 1)**: Daylight tracking, sky patterns, shadows

## Tech Stack

- React 18 with Vite
- Tailwind CSS 3 (not v4)
- localStorage for persistence
- Single-file architecture (all components in App.jsx)

## Key Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | All React components and quiz data |
| `src/index.css` | Tailwind directives only |
| `vite.config.js` | Dev server on port 3000, network access enabled |
| `tailwind.config.js` | Content paths for Tailwind |

## Architecture

The app uses a single-file component architecture in `App.jsx`:

```
PikminScienceTracker (main)
├── HomeScreen - User selection
├── MatiasDashboard - Grade 3 features
│   ├── Track tab - Weather entry form
│   ├── Graph tab - Weather visualization
│   ├── Climate tab - Climate zones education
│   └── Quiz tab - QuizTab component
├── AnitaDashboard - Grade 1 features
│   ├── Track tab - Daylight entry form
│   ├── Shadow tab - Activity guide
│   ├── Pattern tab - Data visualization
│   └── Quiz tab - QuizTab component
├── QuizTab - Reusable quiz component
├── CelebrationOverlay - Success animations
└── Helper components (Pikmin, WeatherIcon, Star, ProgressBar)
```

## Data Structure

### Matias Data (localStorage key: `pikmin-science-matias`)
```javascript
{
  weatherEntries: [{ id, date, highTemp, lowTemp, weather }],
  climateAnswer: string,
  quizAnswers: { [questionKey]: boolean },
  dailyStreaks: number,
  lastQuizDate: string | null
}
```

### Anita Data (localStorage key: `pikmin-science-anita`)
```javascript
{
  daylightEntries: [{ id, date, sunrise, sunset, daylightHours }],
  shadowObservations: [],
  quizAnswers: { [questionKey]: boolean },
  dailyStreaks: number,
  lastQuizDate: string | null
}
```

## Quiz System

Questions are stored in `matiasQuizData` and `anitaQuizData` objects. Each has:
- `standards`: Array of learning standards with id, title, statement, icon, color
- `questions`: Array of question objects linked to standards

Question key format: `${standardId}-${question.slice(0, 20)}`

Daily questions rotate based on day of year: `dayOfYear % questions.length`

## Common Tasks

### Adding a new quiz question
1. Find the appropriate quiz data object (`matiasQuizData` or `anitaQuizData`)
2. Add question to the `questions` array with matching `standardId`
3. Ensure `correct` index matches the right answer (0-indexed)

### Adding a new learning standard
1. Add standard object to the `standards` array
2. Add questions with the new `standardId`
3. Choose a color from: yellow, green, purple, red, pink

### Modifying the Pikmin component
The Pikmin SVG is defined in the `Pikmin` component. Colors are defined in the `colors` object. The SVG uses ellipses and circles to draw the character.

### Changing celebration behavior
Modify the `celebrate()` function and `CelebrationOverlay` component. Currently shows for 2500ms.

## Styling Conventions

- Use Tailwind utility classes
- Gradients: `bg-gradient-to-r from-{color}-400 to-{color}-500`
- Rounded corners: `rounded-xl` (small), `rounded-2xl` (medium), `rounded-3xl` (large)
- Shadows: `shadow-lg`, `shadow-2xl`
- Glass effect: `bg-white/90 backdrop-blur`
- Hover states: `hover:scale-105 transition-transform`

## Development Commands

```bash
# Start dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Notes for AI Assistants

1. **Keep it kid-friendly**: This is for Grade 1 and Grade 3 students. UI should be colorful, encouraging, and easy to understand.

2. **Preserve the theme**: Pikmin characters and nature/science themes should be maintained.

3. **localStorage is the database**: No backend. All data persists in browser localStorage.

4. **Single file architecture**: All components are in App.jsx. This is intentional for simplicity.

5. **Quiz integrity**: Don't change correct answers without reviewing the educational content.

6. **Tailwind v3**: This uses Tailwind CSS v3, not v4. The `@tailwind` directives are correct.

7. **Network access**: Vite is configured to listen on 0.0.0.0:3000 for local network access from tablets/phones.
