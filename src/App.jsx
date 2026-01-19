import React, { useState, useEffect } from 'react';

// ============ localStorage Persistence ============
const STORAGE_KEYS = {
  matias: 'pikmin-science-matias',
  anita: 'pikmin-science-anita',
};

const loadData = (key, defaultValue) => {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : defaultValue;
  } catch {
    return defaultValue;
  }
};

const saveData = (key, data) => {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error('Failed to save data:', e);
  }
};

// ============ Components ============

// Pikmin character component with animations
const Pikmin = ({ color, size = 40, animate = true, onClick }) => {
  const colors = {
    red: { body: '#E53935', leaf: '#4CAF50' },
    yellow: { body: '#FDD835', leaf: '#4CAF50' },
    blue: { body: '#1E88E5', leaf: '#4CAF50' },
    purple: { body: '#8E24AA', leaf: '#4CAF50' },
    pink: { body: '#EC407A', leaf: '#4CAF50' },
    white: { body: '#ECEFF1', leaf: '#4CAF50' },
    rock: { body: '#78909C', leaf: '#4CAF50' },
  };

  const c = colors[color] || colors.red;

  return (
    <svg
      width={size}
      height={size * 1.5}
      viewBox="0 0 40 60"
      onClick={onClick}
      className={`${animate ? 'animate-bounce' : ''} ${onClick ? 'cursor-pointer hover:scale-110 transition-transform' : ''}`}
      style={{ animationDuration: '1s', animationDelay: `${Math.random() * 0.5}s` }}
    >
      <ellipse cx="20" cy="8" rx="6" ry="10" fill={c.leaf} />
      <line x1="20" y1="18" x2="20" y2="28" stroke="#7CB342" strokeWidth="2" />
      <ellipse cx="20" cy="38" rx="12" ry="16" fill={c.body} />
      <circle cx="16" cy="34" r="4" fill="white" />
      <circle cx="24" cy="34" r="4" fill="white" />
      <circle cx="16" cy="35" r="2" fill="#333" />
      <circle cx="24" cy="35" r="2" fill="#333" />
      <ellipse cx="20" cy="40" rx="3" ry="4" fill={color === 'white' ? '#CFD8DC' : '#C62828'} />
      <ellipse cx="14" cy="54" rx="5" ry="3" fill={c.body} />
      <ellipse cx="26" cy="54" rx="5" ry="3" fill={c.body} />
    </svg>
  );
};

// Weather icon component
const WeatherIcon = ({ type, size = 48, selected, onClick }) => {
  const icons = {
    sunny: '☀️',
    cloudy: '🌤️',
    rainy: '🌧️',
    snowy: '❄️',
    stormy: '⛈️',
    windy: '💨',
  };

  return (
    <button
      onClick={onClick}
      className={`text-4xl p-3 rounded-2xl transition-all duration-300 transform hover:scale-125
        ${selected ? 'bg-yellow-300 shadow-lg scale-110 ring-4 ring-yellow-400' : 'bg-white/50 hover:bg-white/80'}`}
      style={{ fontSize: size }}
    >
      {icons[type]}
    </button>
  );
};

// Star component
const Star = ({ filled, delay = 0 }) => (
  <span
    className={`text-3xl transition-all duration-500 ${filled ? 'text-yellow-400 scale-110' : 'text-gray-300'}`}
    style={{
      animationDelay: `${delay}ms`,
      display: 'inline-block',
      transform: filled ? 'rotate(0deg)' : 'rotate(-15deg)'
    }}
  >
    {filled ? '⭐' : '☆'}
  </span>
);

// Progress bar component
const ProgressBar = ({ progress, color, label }) => (
  <div className="w-full">
    <div className="flex justify-between mb-1">
      <span className="text-sm font-bold text-gray-700">{label}</span>
      <span className="text-sm font-bold text-gray-700">{Math.round(progress)}%</span>
    </div>
    <div className="w-full h-4 bg-gray-200 rounded-full overflow-hidden">
      <div
        className={`h-full rounded-full transition-all duration-1000 ease-out ${color}`}
        style={{ width: `${Math.min(progress, 100)}%` }}
      />
    </div>
  </div>
);

// ============ QUIZ DATA ============

// Matias Quiz Questions (Grade 3 - LP4 + LP5)
const matiasQuizData = {
  standards: [
    {
      id: '3-ESS2-1',
      title: 'Weather Tables & Graphs',
      statement: 'I can use tables and graphs to represent typical weather conditions for a given season.',
      icon: '📊',
      color: 'yellow',
    },
    {
      id: '3-ESS2-2',
      title: 'Climate Zones',
      statement: 'I can describe climates in different regions of the world.',
      icon: '🌍',
      color: 'green',
    },
    {
      id: '3-ESS3-1',
      title: 'Extreme Weather Safety',
      statement: 'I can discuss solutions to dangers caused by extreme weather conditions.',
      icon: '🌪️',
      color: 'purple',
    },
    {
      id: '3-PS2-1',
      title: 'Forces & Motion',
      statement: 'I can show the effects of balanced and unbalanced forces on the motion of an object.',
      icon: '💪',
      color: 'red',
    },
  ],
  questions: [
    // 3-ESS2-1: Weather Tables & Graphs
    {
      standardId: '3-ESS2-1',
      question: 'If you wanted to show how many sunny days vs. rainy days you had this month, what would be the BEST way to show it?',
      options: ['Write a story', 'Draw a bar graph', 'Take a photo', 'Make a list'],
      correct: 1,
      explanation: 'Bar graphs are perfect for comparing amounts of different things, like weather types!',
      difficulty: 1,
    },
    {
      standardId: '3-ESS2-1',
      question: 'You tracked the temperature for 7 days. On a line graph, what would the bottom (x-axis) show?',
      options: ['Temperature', 'Days of the week', 'Weather type', 'Your name'],
      correct: 1,
      explanation: 'The bottom of a line graph usually shows time (like days), and the side shows what you measured (temperature)!',
      difficulty: 2,
    },
    {
      standardId: '3-ESS2-1',
      question: 'Which is typical winter weather in most of the United States?',
      options: ['Hot and humid', 'Cold with possible snow', 'Tropical storms', 'Constant rain'],
      correct: 1,
      explanation: 'Winter in most of the US is cold, and many places get snow!',
      difficulty: 1,
    },
    {
      standardId: '3-ESS2-1',
      question: 'Your weather table shows 10 sunny days and 4 rainy days. Which bar would be TALLER on your graph?',
      options: ['Rainy days', 'Sunny days', 'They would be the same', 'Cannot tell'],
      correct: 1,
      explanation: 'The sunny bar would be taller because 10 is more than 4!',
      difficulty: 1,
    },
    // 3-ESS2-2: Climate Zones
    {
      standardId: '3-ESS2-2',
      question: 'The Amazon Rainforest is hot and wet all year. What climate zone is it in?',
      options: ['Polar', 'Desert', 'Tropical', 'Temperate'],
      correct: 2,
      explanation: 'Tropical climates are hot and wet all year round - perfect for rainforests!',
      difficulty: 1,
    },
    {
      standardId: '3-ESS2-2',
      question: 'Antarctica is covered in ice and extremely cold. What climate zone is this?',
      options: ['Tropical', 'Temperate', 'Desert', 'Polar'],
      correct: 3,
      explanation: 'Polar regions are at the top and bottom of Earth and are cold all year!',
      difficulty: 1,
    },
    {
      standardId: '3-ESS2-2',
      question: 'California has warm summers, cool winters, and 4 seasons. What climate zone is this?',
      options: ['Polar', 'Tropical', 'Temperate', 'Desert'],
      correct: 2,
      explanation: 'Temperate climates have four seasons and temperatures that aren\'t too extreme!',
      difficulty: 2,
    },
    {
      standardId: '3-ESS2-2',
      question: 'The Sahara gets very little rain and is very hot during the day. This is a...',
      options: ['Temperate climate', 'Tropical climate', 'Dry/Desert climate', 'Polar climate'],
      correct: 2,
      explanation: 'Deserts are dry climates with very little rainfall!',
      difficulty: 1,
    },
    {
      standardId: '3-ESS2-2',
      question: 'Why do different parts of the world have different climates?',
      options: ['Random chance', 'Distance from the equator and other factors', 'The government decides', 'People choose their weather'],
      correct: 1,
      explanation: 'Climate depends on how far a place is from the equator, nearby oceans, mountains, and more!',
      difficulty: 3,
    },
    // 3-ESS3-1: Extreme Weather Safety
    {
      standardId: '3-ESS3-1',
      question: 'During a tornado warning, the SAFEST place to go is...',
      options: ['Near a window to watch', 'A basement or interior room', 'Outside to run away', 'In a car'],
      correct: 1,
      explanation: 'Basements and interior rooms without windows protect you from flying debris!',
      difficulty: 1,
    },
    {
      standardId: '3-ESS3-1',
      question: 'Why do people board up windows before a hurricane?',
      options: ['To keep it dark inside', 'To stop wind and debris from breaking in', 'For decoration', 'To keep it warm'],
      correct: 1,
      explanation: 'Hurricane winds can throw objects through windows. Boards provide protection!',
      difficulty: 2,
    },
    {
      standardId: '3-ESS3-1',
      question: 'During a lightning storm, you should...',
      options: ['Stand under a tall tree', 'Go swimming', 'Get inside a building', 'Hold up a metal pole'],
      correct: 2,
      explanation: 'Lightning strikes tall objects. Being inside a building is the safest option!',
      difficulty: 1,
    },
    {
      standardId: '3-ESS3-1',
      question: 'A weather siren goes off. What should you do FIRST?',
      options: ['Ignore it', 'Take a photo', 'Find out what warning it is', 'Go outside to look'],
      correct: 2,
      explanation: 'Different warnings need different responses. Find out what the danger is first!',
      difficulty: 2,
    },
    {
      standardId: '3-ESS3-1',
      question: 'Which is a good way communities prepare for floods?',
      options: ['Building houses in valleys', 'Creating drainage systems and barriers', 'Ignoring weather warnings', 'Paving over all grass'],
      correct: 1,
      explanation: 'Drainage systems and barriers help direct water away from homes and buildings!',
      difficulty: 3,
    },
    // 3-PS2-1: Forces & Motion
    {
      standardId: '3-PS2-1',
      question: 'Two teams are pulling a rope with EQUAL strength. The rope doesn\'t move. The forces are...',
      options: ['Unbalanced', 'Balanced', 'Missing', 'Broken'],
      correct: 1,
      explanation: 'When forces are equal and opposite, they\'re balanced - nothing moves!',
      difficulty: 1,
    },
    {
      standardId: '3-PS2-1',
      question: 'A soccer ball is sitting still. What will make it move?',
      options: ['Balanced forces', 'Unbalanced forces', 'No forces', 'Thinking about it'],
      correct: 1,
      explanation: 'Unbalanced forces (like a kick) cause objects to start moving!',
      difficulty: 1,
    },
    {
      standardId: '3-PS2-1',
      question: 'In tug-of-war, Team A has 5 strong players and Team B has 2 players. The forces are...',
      options: ['Balanced', 'Unbalanced', 'Equal', 'The same'],
      correct: 1,
      explanation: 'Team A pulls harder, so the forces are unbalanced and the rope moves toward them!',
      difficulty: 2,
    },
    {
      standardId: '3-PS2-1',
      question: 'A tornado picks up a car and throws it. This happens because...',
      options: ['The car wanted to fly', 'Balanced forces from the wind', 'Unbalanced forces from powerful winds', 'Magic'],
      correct: 2,
      explanation: 'Tornado winds create unbalanced forces strong enough to move heavy objects!',
      difficulty: 2,
    },
    {
      standardId: '3-PS2-1',
      question: 'A book sits on a table without moving. Gravity pulls it DOWN. What pushes it UP?',
      options: ['Nothing', 'The table', 'The air', 'The book pushes itself'],
      correct: 1,
      explanation: 'The table pushes up with the same force that gravity pulls down - balanced forces!',
      difficulty: 3,
    },
    {
      standardId: '3-PS2-1',
      question: 'You push a box to the right with 10 newtons. Your friend pushes left with 10 newtons. The box...',
      options: ['Moves right', 'Moves left', 'Stays still', 'Explodes'],
      correct: 2,
      explanation: 'Equal forces in opposite directions are balanced - the box stays still!',
      difficulty: 2,
    },
  ],
};

// Anita Quiz Questions (Grade 1 - LP5)
const anitaQuizData = {
  standards: [
    {
      id: '1-ESS1-1',
      title: 'Sky Patterns',
      statement: 'I can use what I know about the sun, moon, and stars to find patterns that can be predicted.',
      icon: '⭐',
      color: 'purple',
    },
    {
      id: '1-ESS1-2',
      title: 'Daylight Tracking',
      statement: 'I can keep track of the amount of daylight at different times of the year.',
      icon: '☀️',
      color: 'yellow',
    },
  ],
  questions: [
    // 1-ESS1-1: Sky Patterns
    {
      standardId: '1-ESS1-1',
      question: 'Where does the sun rise every morning?',
      options: ['In the west', 'In the east', 'In the north', 'Somewhere different each day'],
      correct: 1,
      explanation: 'The sun always rises in the east! That\'s a pattern we can count on.',
      difficulty: 1,
    },
    {
      standardId: '1-ESS1-1',
      question: 'Where does the sun go at the end of each day?',
      options: ['It disappears forever', 'It sets in the west', 'It goes to sleep', 'It sets in the east'],
      correct: 1,
      explanation: 'The sun sets in the west every evening - another pattern!',
      difficulty: 1,
    },
    {
      standardId: '1-ESS1-1',
      question: 'Why do we have day and night?',
      options: ['The sun turns on and off', 'Earth spins around', 'Someone flips a switch', 'The moon blocks the sun'],
      correct: 1,
      explanation: 'Earth spins like a top! When our side faces the sun, it\'s day. When it faces away, it\'s night.',
      difficulty: 2,
    },
    {
      standardId: '1-ESS1-1',
      question: 'Your shadow is long in the morning. What happens to it by noon?',
      options: ['It gets longer', 'It gets shorter', 'It disappears', 'It changes color'],
      correct: 1,
      explanation: 'When the sun is high at noon, your shadow is shortest!',
      difficulty: 2,
    },
    {
      standardId: '1-ESS1-1',
      question: 'The moon looks different each night. This is called...',
      options: ['Moon magic', 'Moon phases', 'Moon breaking', 'Moon painting'],
      correct: 1,
      explanation: 'Moon phases are the pattern of how the moon looks different throughout the month!',
      difficulty: 2,
    },
    {
      standardId: '1-ESS1-1',
      question: 'Can we see stars during the day?',
      options: ['Yes, always', 'No, the sun is too bright', 'Only on Tuesdays', 'Only if we wish'],
      correct: 1,
      explanation: 'Stars are always there, but the sun is so bright during the day we can\'t see them!',
      difficulty: 1,
    },
    {
      standardId: '1-ESS1-1',
      question: 'If you see a full moon tonight, when will you see it full again?',
      options: ['Tomorrow', 'In about a month', 'Never', 'Next year'],
      correct: 1,
      explanation: 'The moon goes through all its phases in about one month, then starts over!',
      difficulty: 3,
    },
    {
      standardId: '1-ESS1-1',
      question: 'Why do shadows move during the day?',
      options: ['They get tired', 'The sun moves across the sky', 'The ground moves', 'Wind pushes them'],
      correct: 1,
      explanation: 'As the sun moves across the sky, it shines from different angles, so shadows move!',
      difficulty: 2,
    },
    // 1-ESS1-2: Daylight Tracking
    {
      standardId: '1-ESS1-2',
      question: 'In summer, the days are usually...',
      options: ['Shorter', 'Longer', 'The same as winter', 'Only 5 hours'],
      correct: 1,
      explanation: 'Summer days are longer! We get more hours of sunlight.',
      difficulty: 1,
    },
    {
      standardId: '1-ESS1-2',
      question: 'In winter, the sun sets...',
      options: ['Later than summer', 'Earlier than summer', 'At the same time as summer', 'At midnight'],
      correct: 1,
      explanation: 'In winter, the sun sets earlier, so we have fewer hours of daylight.',
      difficulty: 1,
    },
    {
      standardId: '1-ESS1-2',
      question: 'It\'s January. Are the days getting longer or shorter?',
      options: ['Shorter', 'Longer', 'Staying the same', 'There is no pattern'],
      correct: 1,
      explanation: 'After December 21st, days start getting longer bit by bit until summer!',
      difficulty: 2,
    },
    {
      standardId: '1-ESS1-2',
      question: 'How can you find out when the sun rises?',
      options: ['Guess', 'Check a weather app or calendar', 'Ask the sun', 'It\'s always at 6 AM'],
      correct: 1,
      explanation: 'Weather apps and calendars tell us exact sunrise and sunset times!',
      difficulty: 1,
    },
    {
      standardId: '1-ESS1-2',
      question: 'You had 10 hours of daylight Monday. Tuesday you had 10 hours and 2 minutes. What\'s happening?',
      options: ['Days are getting shorter', 'Days are getting longer', 'Nothing is changing', 'The clock is broken'],
      correct: 1,
      explanation: 'Each day has a little more sunlight - the days are getting longer!',
      difficulty: 2,
    },
    {
      standardId: '1-ESS1-2',
      question: 'Why do we track hours of daylight?',
      options: ['For fun only', 'To find patterns and make predictions', 'Because the teacher said so', 'To count to 100'],
      correct: 1,
      explanation: 'Tracking daylight helps us see patterns and predict what will happen next!',
      difficulty: 2,
    },
    {
      standardId: '1-ESS1-2',
      question: 'Which season has the MOST hours of daylight?',
      options: ['Winter', 'Fall', 'Summer', 'Spring'],
      correct: 2,
      explanation: 'Summer has the longest days and most hours of sunlight!',
      difficulty: 1,
    },
    {
      standardId: '1-ESS1-2',
      question: 'If today has 10 hours of daylight and it\'s getting close to summer, tomorrow will probably have...',
      options: ['Less than 10 hours', 'Exactly 10 hours', 'A little more than 10 hours', 'No daylight'],
      correct: 2,
      explanation: 'As we get closer to summer, each day has a little more daylight!',
      difficulty: 2,
    },
  ],
};

// ============ MAIN APP ============
export default function PikminScienceTracker() {
  const [activeUser, setActiveUser] = useState(null);

  // Load from localStorage with defaults
  const [matiasData, setMatiasData] = useState(() =>
    loadData(STORAGE_KEYS.matias, {
      weatherEntries: [],
      climateAnswer: '',
      quizAnswers: {},
      dailyStreaks: 0,
      lastQuizDate: null,
    })
  );

  const [anitaData, setAnitaData] = useState(() =>
    loadData(STORAGE_KEYS.anita, {
      daylightEntries: [],
      shadowObservations: [],
      quizAnswers: {},
      dailyStreaks: 0,
      lastQuizDate: null,
    })
  );

  const [showCelebration, setShowCelebration] = useState(false);
  const [celebrationMessage, setCelebrationMessage] = useState('');

  // Save to localStorage on changes
  useEffect(() => {
    saveData(STORAGE_KEYS.matias, matiasData);
  }, [matiasData]);

  useEffect(() => {
    saveData(STORAGE_KEYS.anita, anitaData);
  }, [anitaData]);

  const celebrate = (message) => {
    setCelebrationMessage(message);
    setShowCelebration(true);
    setTimeout(() => setShowCelebration(false), 2500);
  };

  const matiasProgress = Math.min((matiasData.weatherEntries.length / 14) * 100, 100);
  const anitaProgress = Math.min((anitaData.daylightEntries.length / 7) * 100, 100);

  // ============ HOME SCREEN ============
  const HomeScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-green-400 via-green-500 to-emerald-600 p-6 overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(12)].map((_, i) => (
          <div
            key={i}
            className="absolute animate-float"
            style={{
              left: `${Math.random() * 90}%`,
              top: `${Math.random() * 80}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: `${3 + Math.random() * 2}s`,
              opacity: 0.3,
            }}
          >
            <Pikmin color={['red', 'yellow', 'blue', 'purple', 'pink'][i % 5]} size={30} animate={false} />
          </div>
        ))}
      </div>

      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-black text-white drop-shadow-lg mb-2 animate-pulse">
            🌱 PIKMIN SCIENCE SQUAD 🌱
          </h1>
          <p className="text-xl text-white/90 font-semibold">Choose Your Explorer!</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mt-8">
          {/* Matias Card */}
          <button
            onClick={() => setActiveUser('matias')}
            className="group relative bg-gradient-to-br from-red-400 to-orange-500 rounded-3xl p-8 shadow-2xl transform transition-all duration-300 hover:scale-105 hover:rotate-1"
          >
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
              <div className="flex gap-1">
                <Pikmin color="red" size={50} />
                <Pikmin color="yellow" size={50} />
                <Pikmin color="rock" size={50} />
              </div>
            </div>
            <div className="mt-12 text-center">
              <h2 className="text-4xl font-black text-white mb-2">MATIAS</h2>
              <p className="text-white/90 font-semibold text-lg">Weather Commander</p>
              <div className="mt-4 bg-white/20 rounded-xl p-3">
                <p className="text-white text-sm">🌪️ Track Weather • 📊 Make Graphs • 💪 Learn Forces</p>
              </div>
              <div className="mt-4">
                <ProgressBar progress={matiasProgress} color="bg-yellow-400" label="Mission Progress" />
              </div>
              <div className="mt-3 flex justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} filled={matiasProgress >= (i + 1) * 20} delay={i * 100} />
                ))}
              </div>
            </div>
          </button>

          {/* Anita Card */}
          <button
            onClick={() => setActiveUser('anita')}
            className="group relative bg-gradient-to-br from-pink-400 to-purple-500 rounded-3xl p-8 shadow-2xl transform transition-all duration-300 hover:scale-105 hover:-rotate-1"
          >
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
              <div className="flex gap-1">
                <Pikmin color="pink" size={50} />
                <Pikmin color="purple" size={50} />
                <Pikmin color="blue" size={50} />
              </div>
            </div>
            <div className="mt-12 text-center">
              <h2 className="text-4xl font-black text-white mb-2">ANITA</h2>
              <p className="text-white/90 font-semibold text-lg">Sky Explorer</p>
              <div className="mt-4 bg-white/20 rounded-xl p-3">
                <p className="text-white text-sm">☀️ Track Sunlight • 🌙 Watch Shadows • ⭐ Find Patterns</p>
              </div>
              <div className="mt-4">
                <ProgressBar progress={anitaProgress} color="bg-pink-300" label="Mission Progress" />
              </div>
              <div className="mt-3 flex justify-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} filled={anitaProgress >= (i + 1) * 20} delay={i * 100} />
                ))}
              </div>
            </div>
          </button>
        </div>

        <div className="mt-8 bg-white/20 backdrop-blur-sm rounded-2xl p-6">
          <h3 className="text-xl font-bold text-white text-center mb-4">📈 Squad Progress</h3>
          <div className="grid grid-cols-2 gap-4 text-center">
            <div className="bg-white/30 rounded-xl p-4">
              <p className="text-3xl font-black text-white">{matiasData.weatherEntries.length}</p>
              <p className="text-white/80 text-sm">Weather Days Logged</p>
            </div>
            <div className="bg-white/30 rounded-xl p-4">
              <p className="text-3xl font-black text-white">{anitaData.daylightEntries.length}</p>
              <p className="text-white/80 text-sm">Daylight Days Tracked</p>
            </div>
          </div>
        </div>

        {/* Parent Reset Button */}
        <div className="mt-6 text-center">
          <button
            onClick={() => {
              if (window.confirm('Reset all data for both kids? This cannot be undone!')) {
                setMatiasData({ weatherEntries: [], climateAnswer: '', quizAnswers: {}, dailyStreaks: 0, lastQuizDate: null });
                setAnitaData({ daylightEntries: [], shadowObservations: [], quizAnswers: {}, dailyStreaks: 0, lastQuizDate: null });
              }
            }}
            className="text-white/50 text-sm hover:text-white/80 underline"
          >
            Parent: Reset All Data
          </button>
        </div>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(-5deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        .animate-float { animation: float 4s ease-in-out infinite; }
      `}</style>
    </div>
  );

  // ============ QUIZ COMPONENT ============
  const QuizTab = ({ quizData, userData, setUserData, userColor }) => {
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    const [showResult, setShowResult] = useState(false);
    const [currentQuestion, setCurrentQuestion] = useState(null);
    const [quizMode, setQuizMode] = useState('daily');
    const [selectedStandard, setSelectedStandard] = useState(null);

    const getTodayQuestion = () => {
      const today = new Date();
      const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
      const questionIndex = dayOfYear % quizData.questions.length;
      return quizData.questions[questionIndex];
    };

    const isDailyCompleted = () => {
      const today = new Date().toDateString();
      return userData.lastQuizDate === today;
    };

    const getRandomQuestion = (standardId = null) => {
      let questions = quizData.questions;
      if (standardId) {
        questions = questions.filter(q => q.standardId === standardId);
      }
      const unanswered = questions.filter(q => !userData.quizAnswers[`${q.standardId}-${q.question.slice(0, 20)}`]);
      const pool = unanswered.length > 0 ? unanswered : questions;
      return pool[Math.floor(Math.random() * pool.length)];
    };

    const getStandardProgress = (standardId) => {
      const standardQuestions = quizData.questions.filter(q => q.standardId === standardId);
      const answeredCorrectly = standardQuestions.filter(q =>
        userData.quizAnswers[`${q.standardId}-${q.question.slice(0, 20)}`] === true
      ).length;
      return (answeredCorrectly / standardQuestions.length) * 100;
    };

    const handleAnswer = (index) => {
      if (showResult) return;
      setSelectedAnswer(index);
      setShowResult(true);

      const isCorrect = index === currentQuestion.correct;
      const questionKey = `${currentQuestion.standardId}-${currentQuestion.question.slice(0, 20)}`;

      if (isCorrect) {
        celebrate('🎉 Correct! Great job, Science Explorer!');
        setUserData(prev => ({
          ...prev,
          quizAnswers: { ...prev.quizAnswers, [questionKey]: true },
          lastQuizDate: quizMode === 'daily' ? new Date().toDateString() : prev.lastQuizDate,
          dailyStreaks: quizMode === 'daily' ? (prev.dailyStreaks || 0) + 1 : prev.dailyStreaks,
        }));
      }
    };

    const startQuestion = (mode, standardId = null) => {
      setQuizMode(mode);
      setSelectedStandard(standardId);
      setSelectedAnswer(null);
      setShowResult(false);
      if (mode === 'daily') {
        setCurrentQuestion(getTodayQuestion());
      } else {
        setCurrentQuestion(getRandomQuestion(standardId));
      }
    };

    const colorThemes = {
      yellow: { bg: 'from-yellow-400 to-orange-400', light: 'bg-yellow-100', border: 'border-yellow-400', text: 'text-yellow-600' },
      green: { bg: 'from-green-400 to-emerald-500', light: 'bg-green-100', border: 'border-green-400', text: 'text-green-600' },
      purple: { bg: 'from-purple-400 to-indigo-500', light: 'bg-purple-100', border: 'border-purple-400', text: 'text-purple-600' },
      red: { bg: 'from-red-400 to-rose-500', light: 'bg-red-100', border: 'border-red-400', text: 'text-red-600' },
      pink: { bg: 'from-pink-400 to-rose-400', light: 'bg-pink-100', border: 'border-pink-400', text: 'text-pink-600' },
    };

    // Standards Overview (no question selected)
    if (!currentQuestion) {
      return (
        <div className="bg-white/90 backdrop-blur rounded-3xl p-6 shadow-2xl">
          <h2 className="text-2xl font-black text-gray-800 mb-2 flex items-center gap-2">
            <span className="text-3xl">🎯</span> I Can Statements
          </h2>
          <p className="text-gray-600 mb-4">Test your knowledge and track your progress!</p>

          {/* Daily Challenge Card */}
          <div className={`mb-6 rounded-2xl p-4 ${isDailyCompleted() ? 'bg-green-100' : `bg-gradient-to-r ${colorThemes[userColor].bg}`}`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className={`font-black text-lg ${isDailyCompleted() ? 'text-green-700' : 'text-white'}`}>
                  {isDailyCompleted() ? '✅ Daily Challenge Complete!' : '🌟 Daily Challenge'}
                </h3>
                <p className={`text-sm ${isDailyCompleted() ? 'text-green-600' : 'text-white/80'}`}>
                  {isDailyCompleted() ? 'Come back tomorrow!' : 'A new question every day!'}
                </p>
                {userData.dailyStreaks > 0 && (
                  <p className={`text-sm font-bold ${isDailyCompleted() ? 'text-green-600' : 'text-white'}`}>
                    🔥 {userData.dailyStreaks} day streak!
                  </p>
                )}
              </div>
              {!isDailyCompleted() && (
                <button
                  onClick={() => startQuestion('daily')}
                  className="bg-white text-gray-800 px-4 py-2 rounded-xl font-bold shadow-lg hover:scale-105 transition-transform"
                >
                  START →
                </button>
              )}
            </div>
          </div>

          {/* Standards List */}
          <h3 className="font-bold text-gray-700 mb-3">📚 Practice by Standard:</h3>
          <div className="space-y-3">
            {quizData.standards.map((standard) => {
              const progress = getStandardProgress(standard.id);
              const theme = colorThemes[standard.color];
              return (
                <div
                  key={standard.id}
                  className={`${theme.light} border-2 ${theme.border} rounded-2xl p-4 transition-all hover:shadow-lg`}
                >
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{standard.icon}</span>
                    <div className="flex-1">
                      <h4 className="font-black text-gray-800">{standard.title}</h4>
                      <p className="text-sm text-gray-600 mb-2">{standard.statement}</p>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className={`h-full bg-gradient-to-r ${theme.bg} transition-all duration-1000`}
                            style={{ width: `${progress}%` }}
                          />
                        </div>
                        <span className={`text-sm font-bold ${theme.text}`}>{Math.round(progress)}%</span>
                      </div>
                    </div>
                    <button
                      onClick={() => startQuestion('practice', standard.id)}
                      className={`bg-gradient-to-r ${theme.bg} text-white px-3 py-2 rounded-xl font-bold shadow hover:scale-105 transition-transform text-sm`}
                    >
                      Practice
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Random Practice Button */}
          <button
            onClick={() => startQuestion('practice')}
            className={`mt-4 w-full py-3 bg-gradient-to-r ${colorThemes[userColor].bg} text-white rounded-2xl font-black text-lg shadow-lg hover:scale-102 transition-transform`}
          >
            🎲 Random Practice Question
          </button>
        </div>
      );
    }

    // Question View
    const standard = quizData.standards.find(s => s.id === currentQuestion.standardId);
    const theme = colorThemes[standard?.color || userColor];

    return (
      <div className="bg-white/90 backdrop-blur rounded-3xl p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={() => setCurrentQuestion(null)}
            className="text-gray-500 hover:text-gray-700 font-bold"
          >
            ← Back
          </button>
          <div className={`px-3 py-1 rounded-full ${theme.light} ${theme.text} font-bold text-sm`}>
            {standard?.icon} {standard?.title}
          </div>
          {quizMode === 'daily' && (
            <div className="text-yellow-500 font-bold">🌟 DAILY</div>
          )}
        </div>

        {/* Question */}
        <div className={`bg-gradient-to-r ${theme.bg} rounded-2xl p-6 mb-4`}>
          <div className="flex justify-center mb-4">
            {['red', 'yellow', 'blue'].map((color, i) => (
              <div key={color} style={{ animationDelay: `${i * 0.2}s` }} className="animate-bounce">
                <Pikmin color={color} size={35} />
              </div>
            ))}
          </div>
          <p className="text-white text-xl font-bold text-center">{currentQuestion.question}</p>
        </div>

        {/* Answer Options */}
        <div className="space-y-3 mb-4">
          {currentQuestion.options.map((option, index) => {
            let buttonClass = 'bg-gray-100 hover:bg-gray-200 border-2 border-gray-200';

            if (showResult) {
              if (index === currentQuestion.correct) {
                buttonClass = 'bg-green-100 border-2 border-green-500 ring-2 ring-green-300';
              } else if (index === selectedAnswer && index !== currentQuestion.correct) {
                buttonClass = 'bg-red-100 border-2 border-red-400';
              } else {
                buttonClass = 'bg-gray-50 border-2 border-gray-200 opacity-50';
              }
            } else if (selectedAnswer === index) {
              buttonClass = `${theme.light} border-2 ${theme.border}`;
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswer(index)}
                disabled={showResult}
                className={`w-full p-4 rounded-xl font-bold text-left transition-all ${buttonClass} ${!showResult && 'hover:scale-102'}`}
              >
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white shadow mr-3 font-black">
                  {String.fromCharCode(65 + index)}
                </span>
                {option}
                {showResult && index === currentQuestion.correct && (
                  <span className="float-right text-green-500 text-xl">✓</span>
                )}
                {showResult && index === selectedAnswer && index !== currentQuestion.correct && (
                  <span className="float-right text-red-500 text-xl">✗</span>
                )}
              </button>
            );
          })}
        </div>

        {/* Result & Explanation */}
        {showResult && (
          <div className={`rounded-2xl p-4 mb-4 ${selectedAnswer === currentQuestion.correct ? 'bg-green-100' : 'bg-orange-100'}`}>
            <div className="flex items-center gap-2 mb-2">
              {selectedAnswer === currentQuestion.correct ? (
                <>
                  <span className="text-2xl">🎉</span>
                  <span className="font-black text-green-700">Correct!</span>
                </>
              ) : (
                <>
                  <span className="text-2xl">💪</span>
                  <span className="font-black text-orange-700">Keep trying!</span>
                </>
              )}
            </div>
            <p className={`${selectedAnswer === currentQuestion.correct ? 'text-green-700' : 'text-orange-700'}`}>
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Next Button */}
        {showResult && (
          <div className="flex gap-3">
            <button
              onClick={() => setCurrentQuestion(null)}
              className="flex-1 py-3 bg-gray-200 text-gray-700 rounded-xl font-bold hover:bg-gray-300 transition-colors"
            >
              Back to Standards
            </button>
            {quizMode === 'practice' && (
              <button
                onClick={() => startQuestion('practice', selectedStandard)}
                className={`flex-1 py-3 bg-gradient-to-r ${theme.bg} text-white rounded-xl font-bold hover:scale-102 transition-transform`}
              >
                Next Question →
              </button>
            )}
          </div>
        )}

        {/* Difficulty indicator */}
        <div className="mt-4 flex justify-center gap-1">
          {[1, 2, 3].map(level => (
            <span
              key={level}
              className={`w-3 h-3 rounded-full ${level <= currentQuestion.difficulty ? theme.bg.replace('from-', 'bg-').split(' ')[0] : 'bg-gray-200'}`}
            />
          ))}
          <span className="text-xs text-gray-400 ml-2">Difficulty</span>
        </div>
      </div>
    );
  };

  // ============ MATIAS DASHBOARD ============
  const MatiasDashboard = () => {
    const [activeTab, setActiveTab] = useState('track');
    const [newEntry, setNewEntry] = useState({
      date: new Date().toISOString().split('T')[0],
      highTemp: '',
      lowTemp: '',
      weather: '',
    });

    const addWeatherEntry = () => {
      if (newEntry.highTemp && newEntry.lowTemp && newEntry.weather) {
        setMatiasData(prev => ({
          ...prev,
          weatherEntries: [...prev.weatherEntries, { ...newEntry, id: Date.now() }]
        }));
        setNewEntry({ ...newEntry, highTemp: '', lowTemp: '', weather: '' });
        celebrate('🌟 Weather data logged! Great job, Commander!');
      }
    };

    const deleteEntry = (id) => {
      if (window.confirm('Delete this entry?')) {
        setMatiasData(prev => ({
          ...prev,
          weatherEntries: prev.weatherEntries.filter(e => e.id !== id)
        }));
      }
    };

    const weatherCounts = matiasData.weatherEntries.reduce((acc, entry) => {
      acc[entry.weather] = (acc[entry.weather] || 0) + 1;
      return acc;
    }, {});

    const maxCount = Math.max(...Object.values(weatherCounts), 1);

    return (
      <div className="min-h-screen bg-gradient-to-b from-orange-400 via-red-400 to-red-600 p-4">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setActiveUser(null)}
            className="bg-white/20 hover:bg-white/40 text-white px-4 py-2 rounded-full font-bold transition-all"
          >
            ← Back
          </button>
          <div className="flex items-center gap-2">
            <Pikmin color="red" size={40} />
            <h1 className="text-2xl font-black text-white">MATIAS</h1>
          </div>
          <div className="text-white font-bold">
            {matiasData.weatherEntries.length}/14 Days
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: 'track', label: '📝 Track' },
            { id: 'graph', label: '📊 Graph' },
            { id: 'climate', label: '🌍 Climate' },
            { id: 'quiz', label: '🎯 I Can' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-fit py-3 px-4 rounded-2xl font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white text-red-500 shadow-lg scale-105'
                  : 'bg-white/20 text-white hover:bg-white/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Track Tab */}
        {activeTab === 'track' && (
          <div className="bg-white/90 backdrop-blur rounded-3xl p-6 shadow-2xl">
            <h2 className="text-2xl font-black text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-3xl">🌡️</span> Log Today's Weather
            </h2>

            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-600 mb-1">Date</label>
              <input
                type="date"
                value={newEntry.date}
                onChange={e => setNewEntry({ ...newEntry, date: e.target.value })}
                className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-red-400 focus:outline-none text-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-1">🔥 High °F</label>
                <input
                  type="number"
                  value={newEntry.highTemp}
                  onChange={e => setNewEntry({ ...newEntry, highTemp: e.target.value })}
                  placeholder="75"
                  className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-orange-400 focus:outline-none text-2xl font-bold text-center"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-600 mb-1">❄️ Low °F</label>
                <input
                  type="number"
                  value={newEntry.lowTemp}
                  onChange={e => setNewEntry({ ...newEntry, lowTemp: e.target.value })}
                  placeholder="55"
                  className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-blue-400 focus:outline-none text-2xl font-bold text-center"
                />
              </div>
            </div>

            <div className="mb-6">
              <label className="block text-sm font-bold text-gray-600 mb-2">Weather Type</label>
              <div className="flex flex-wrap gap-3 justify-center">
                {['sunny', 'cloudy', 'rainy', 'snowy', 'stormy', 'windy'].map(type => (
                  <WeatherIcon
                    key={type}
                    type={type}
                    selected={newEntry.weather === type}
                    onClick={() => setNewEntry({ ...newEntry, weather: type })}
                  />
                ))}
              </div>
            </div>

            <button
              onClick={addWeatherEntry}
              disabled={!newEntry.highTemp || !newEntry.lowTemp || !newEntry.weather}
              className="w-full py-4 bg-gradient-to-r from-red-500 to-orange-500 text-white rounded-2xl font-black text-xl shadow-lg transform transition-all hover:scale-102 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="flex items-center justify-center gap-2">
                <Pikmin color="red" size={30} animate={false} />
                LOG WEATHER!
                <Pikmin color="yellow" size={30} animate={false} />
              </span>
            </button>

            {matiasData.weatherEntries.length > 0 && (
              <div className="mt-6">
                <h3 className="font-bold text-gray-700 mb-2">Recent Entries:</h3>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {matiasData.weatherEntries.slice(-5).reverse().map(entry => (
                    <div key={entry.id} className="flex items-center justify-between bg-gray-100 rounded-xl p-3">
                      <span className="font-medium">{entry.date}</span>
                      <span className="text-2xl">{{ sunny: '☀️', cloudy: '🌤️', rainy: '🌧️', snowy: '❄️', stormy: '⛈️', windy: '💨' }[entry.weather]}</span>
                      <span className="font-bold text-orange-500">{entry.highTemp}°</span>
                      <span className="font-bold text-blue-500">{entry.lowTemp}°</span>
                      <button onClick={() => deleteEntry(entry.id)} className="text-red-400 hover:text-red-600 text-sm">✕</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Graph Tab */}
        {activeTab === 'graph' && (
          <div className="bg-white/90 backdrop-blur rounded-3xl p-6 shadow-2xl">
            <h2 className="text-2xl font-black text-gray-800 mb-4">📊 Weather Graph</h2>

            {matiasData.weatherEntries.length === 0 ? (
              <div className="text-center py-12">
                <p className="text-6xl mb-4">📝</p>
                <p className="text-gray-500 font-medium">Log weather data to see your graph!</p>
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-b from-blue-50 to-blue-100 rounded-2xl p-4 mb-4">
                  <div className="flex items-end justify-around h-48 gap-2">
                    {['sunny', 'cloudy', 'rainy', 'snowy', 'stormy', 'windy'].map(type => {
                      const count = weatherCounts[type] || 0;
                      const height = maxCount > 0 ? (count / maxCount) * 100 : 0;
                      return (
                        <div key={type} className="flex flex-col items-center flex-1">
                          <span className="text-sm font-bold mb-1">{count}</span>
                          <div
                            className="w-full rounded-t-lg transition-all duration-1000"
                            style={{
                              height: `${height}%`,
                              minHeight: count > 0 ? '20px' : '0',
                              background: { sunny: 'linear-gradient(to top, #FFA726, #FFD54F)', cloudy: 'linear-gradient(to top, #90A4AE, #CFD8DC)', rainy: 'linear-gradient(to top, #42A5F5, #90CAF9)', snowy: 'linear-gradient(to top, #E1F5FE, #FFFFFF)', stormy: 'linear-gradient(to top, #5C6BC0, #7986CB)', windy: 'linear-gradient(to top, #78909C, #B0BEC5)' }[type]
                            }}
                          />
                          <span className="text-2xl mt-2">{{ sunny: '☀️', cloudy: '🌤️', rainy: '🌧️', snowy: '❄️', stormy: '⛈️', windy: '💨' }[type]}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-orange-100 rounded-xl p-4 text-center">
                    <p className="text-sm text-orange-600 font-bold">Highest Temp</p>
                    <p className="text-3xl font-black text-orange-500">
                      {Math.max(...matiasData.weatherEntries.map(e => parseInt(e.highTemp)))}°F
                    </p>
                  </div>
                  <div className="bg-blue-100 rounded-xl p-4 text-center">
                    <p className="text-sm text-blue-600 font-bold">Lowest Temp</p>
                    <p className="text-3xl font-black text-blue-500">
                      {Math.min(...matiasData.weatherEntries.map(e => parseInt(e.lowTemp)))}°F
                    </p>
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Climate Tab */}
        {activeTab === 'climate' && (
          <div className="bg-white/90 backdrop-blur rounded-3xl p-6 shadow-2xl">
            <h2 className="text-2xl font-black text-gray-800 mb-4">🌍 Climate Zones</h2>

            <div className="space-y-3 mb-6">
              {[
                { name: 'TROPICAL', emoji: '🔥', color: 'bg-red-100 border-red-300', desc: 'Hot & wet all year', examples: 'Amazon, Hawaii' },
                { name: 'DRY/DESERT', emoji: '🏜️', color: 'bg-yellow-100 border-yellow-300', desc: 'Very little rain', examples: 'Sahara, Arizona' },
                { name: 'TEMPERATE', emoji: '🍂', color: 'bg-green-100 border-green-300', desc: '4 seasons, mild', examples: 'Most of USA' },
                { name: 'POLAR', emoji: '❄️', color: 'bg-blue-100 border-blue-300', desc: 'Cold all year', examples: 'Antarctica' },
              ].map(zone => (
                <div key={zone.name} className={`${zone.color} border-2 rounded-xl p-4 flex items-center gap-4`}>
                  <span className="text-4xl">{zone.emoji}</span>
                  <div>
                    <h3 className="font-black text-gray-800">{zone.name}</h3>
                    <p className="text-sm text-gray-600">{zone.desc} • {zone.examples}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-purple-100 rounded-xl p-4">
              <label className="block font-bold text-purple-800 mb-2">🤔 What climate zone do YOU live in?</label>
              <select
                value={matiasData.climateAnswer}
                onChange={e => {
                  setMatiasData(prev => ({ ...prev, climateAnswer: e.target.value }));
                  if (e.target.value) celebrate('🎉 Great thinking, Weather Commander!');
                }}
                className="w-full p-3 rounded-xl border-2 border-purple-300 focus:border-purple-500 focus:outline-none text-lg"
              >
                <option value="">Select your answer...</option>
                <option value="tropical">🔥 Tropical</option>
                <option value="dry">🏜️ Dry/Desert</option>
                <option value="temperate">🍂 Temperate</option>
                <option value="polar">❄️ Polar</option>
              </select>
              {matiasData.climateAnswer === 'temperate' && (
                <p className="mt-2 text-green-600 font-bold">✅ Correct! California has a temperate climate!</p>
              )}
            </div>
          </div>
        )}

        {/* Quiz Tab */}
        {activeTab === 'quiz' && (
          <QuizTab
            quizData={matiasQuizData}
            userData={matiasData}
            setUserData={setMatiasData}
            userColor="red"
          />
        )}
      </div>
    );
  };

  // ============ ANITA DASHBOARD ============
  const AnitaDashboard = () => {
    const [activeTab, setActiveTab] = useState('track');
    const [newEntry, setNewEntry] = useState({
      date: new Date().toISOString().split('T')[0],
      sunrise: '',
      sunset: '',
    });

    const addDaylightEntry = () => {
      if (newEntry.sunrise && newEntry.sunset) {
        const [sunH, sunM] = newEntry.sunrise.split(':').map(Number);
        const [setH, setM] = newEntry.sunset.split(':').map(Number);
        const sunriseMinutes = sunH * 60 + sunM;
        const sunsetMinutes = setH * 60 + setM;
        const daylightMinutes = sunsetMinutes - sunriseMinutes;
        const daylightHours = (daylightMinutes / 60).toFixed(1);

        setAnitaData(prev => ({
          ...prev,
          daylightEntries: [...prev.daylightEntries, { ...newEntry, daylightHours, id: Date.now() }]
        }));
        setNewEntry({ ...newEntry, sunrise: '', sunset: '' });
        celebrate('🌟 Daylight tracked! Amazing work, Explorer!');
      }
    };

    const deleteEntry = (id) => {
      if (window.confirm('Delete this entry?')) {
        setAnitaData(prev => ({
          ...prev,
          daylightEntries: prev.daylightEntries.filter(e => e.id !== id)
        }));
      }
    };

    return (
      <div className="min-h-screen bg-gradient-to-b from-pink-400 via-purple-400 to-purple-600 p-4">
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setActiveUser(null)}
            className="bg-white/20 hover:bg-white/40 text-white px-4 py-2 rounded-full font-bold transition-all"
          >
            ← Back
          </button>
          <div className="flex items-center gap-2">
            <Pikmin color="pink" size={40} />
            <h1 className="text-2xl font-black text-white">ANITA</h1>
          </div>
          <div className="text-white font-bold">
            {anitaData.daylightEntries.length}/7 Days
          </div>
        </div>

        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {[
            { id: 'track', label: '☀️ Track' },
            { id: 'shadow', label: '👤 Shadow' },
            { id: 'pattern', label: '⭐ Pattern' },
            { id: 'quiz', label: '🎯 I Can' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 min-w-fit py-3 px-4 rounded-2xl font-bold transition-all whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-white text-purple-500 shadow-lg scale-105'
                  : 'bg-white/20 text-white hover:bg-white/40'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Track Tab */}
        {activeTab === 'track' && (
          <div className="bg-white/90 backdrop-blur rounded-3xl p-6 shadow-2xl">
            <h2 className="text-2xl font-black text-gray-800 mb-4 flex items-center gap-2">
              <span className="text-3xl">🌅</span> Track Today's Sunlight
            </h2>

            <div className="mb-4">
              <label className="block text-sm font-bold text-gray-600 mb-1">Date</label>
              <input
                type="date"
                value={newEntry.date}
                onChange={e => setNewEntry({ ...newEntry, date: e.target.value })}
                className="w-full p-3 rounded-xl border-2 border-gray-200 focus:border-pink-400 focus:outline-none text-lg"
              />
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-gradient-to-b from-orange-100 to-yellow-100 rounded-2xl p-4">
                <label className="block text-sm font-bold text-orange-600 mb-2 flex items-center gap-2">
                  <span className="text-2xl">🌅</span> Sunrise
                </label>
                <input
                  type="time"
                  value={newEntry.sunrise}
                  onChange={e => setNewEntry({ ...newEntry, sunrise: e.target.value })}
                  className="w-full p-3 rounded-xl border-2 border-orange-200 focus:border-orange-400 focus:outline-none text-xl font-bold text-center"
                />
              </div>
              <div className="bg-gradient-to-b from-purple-100 to-pink-100 rounded-2xl p-4">
                <label className="block text-sm font-bold text-purple-600 mb-2 flex items-center gap-2">
                  <span className="text-2xl">🌇</span> Sunset
                </label>
                <input
                  type="time"
                  value={newEntry.sunset}
                  onChange={e => setNewEntry({ ...newEntry, sunset: e.target.value })}
                  className="w-full p-3 rounded-xl border-2 border-purple-200 focus:border-purple-400 focus:outline-none text-xl font-bold text-center"
                />
              </div>
            </div>

            <button
              onClick={addDaylightEntry}
              disabled={!newEntry.sunrise || !newEntry.sunset}
              className="w-full py-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white rounded-2xl font-black text-xl shadow-lg transform transition-all hover:scale-102 hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <span className="flex items-center justify-center gap-2">
                <Pikmin color="pink" size={30} animate={false} />
                LOG DAYLIGHT!
                <Pikmin color="purple" size={30} animate={false} />
              </span>
            </button>

            {anitaData.daylightEntries.length > 0 && (
              <div className="mt-6">
                <h3 className="font-bold text-gray-700 mb-3">☀️ Your Daylight Week:</h3>
                <div className="space-y-2">
                  {anitaData.daylightEntries.slice(-7).map(entry => (
                    <div key={entry.id} className="bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl p-3 flex items-center justify-between">
                      <span className="font-medium text-sm">{entry.date}</span>
                      <div className="flex-1 mx-3 h-4 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full transition-all duration-1000"
                          style={{ width: `${(parseFloat(entry.daylightHours) / 14) * 100}%` }}
                        />
                      </div>
                      <span className="font-bold text-orange-600 min-w-16 text-right">{entry.daylightHours} hrs</span>
                      <button onClick={() => deleteEntry(entry.id)} className="ml-2 text-red-400 hover:text-red-600 text-sm">✕</button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Shadow Tab */}
        {activeTab === 'shadow' && (
          <div className="bg-white/90 backdrop-blur rounded-3xl p-6 shadow-2xl">
            <h2 className="text-2xl font-black text-gray-800 mb-4">👤 Shadow Detective</h2>

            <div className="bg-gradient-to-b from-yellow-100 to-orange-100 rounded-2xl p-6 mb-4">
              <h3 className="font-bold text-gray-700 mb-3">🔍 Shadow Investigation:</h3>
              <ol className="space-y-3">
                {[
                  'Go outside on a sunny day',
                  'Stand in one spot and trace your shadow',
                  'Write down the time',
                  'Come back 1-2 hours later',
                  'Trace your shadow again',
                  'Compare the two shadows!',
                ].map((step, i) => (
                  <li key={i} className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-orange-400 text-white flex items-center justify-center font-bold text-sm">{i + 1}</span>
                    <span className="text-gray-700">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="bg-purple-100 rounded-xl p-4">
              <p className="font-bold text-purple-800 mb-2">🤔 What happened to your shadow?</p>
              <div className="grid grid-cols-3 gap-2">
                {['Got BIGGER', 'Got SMALLER', 'MOVED'].map(option => (
                  <button
                    key={option}
                    onClick={() => celebrate(`Great observation! Shadows change because the sun moves! 🌟`)}
                    className="bg-white hover:bg-purple-200 p-3 rounded-xl font-bold text-purple-700 transition-all hover:scale-105"
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4 bg-blue-100 rounded-xl p-4">
              <p className="text-blue-800 font-medium">
                <span className="text-2xl">💡</span> <strong>Did you know?</strong> Shadows change because the sun moves across the sky!
              </p>
            </div>
          </div>
        )}

        {/* Pattern Tab */}
        {activeTab === 'pattern' && (
          <div className="bg-white/90 backdrop-blur rounded-3xl p-6 shadow-2xl">
            <h2 className="text-2xl font-black text-gray-800 mb-4">⭐ Pattern Finder</h2>

            {anitaData.daylightEntries.length < 3 ? (
              <div className="text-center py-8">
                <p className="text-6xl mb-4">📊</p>
                <p className="text-gray-500 font-medium">Track at least 3 days to find patterns!</p>
                <p className="text-gray-400 text-sm mt-2">You have {anitaData.daylightEntries.length} day(s) logged</p>
              </div>
            ) : (
              <>
                <div className="bg-gradient-to-r from-yellow-100 to-pink-100 rounded-2xl p-4 mb-4">
                  <h3 className="font-bold text-gray-700 mb-3">📈 Your Daylight Data:</h3>
                  <div className="h-40 flex items-end justify-around gap-2">
                    {anitaData.daylightEntries.slice(-7).map(entry => {
                      const height = (parseFloat(entry.daylightHours) / 14) * 100;
                      return (
                        <div key={entry.id} className="flex flex-col items-center flex-1">
                          <span className="text-xs font-bold mb-1">{entry.daylightHours}h</span>
                          <div
                            className="w-full rounded-t-lg bg-gradient-to-t from-orange-400 to-yellow-300 transition-all duration-1000"
                            style={{ height: `${height}%`, minHeight: '20px' }}
                          />
                          <span className="text-xs mt-1 text-gray-500">
                            {new Date(entry.date).toLocaleDateString('en-US', { weekday: 'short' })}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="bg-green-100 rounded-xl p-4 mb-4">
                  <p className="font-bold text-green-800 mb-2">🔍 What pattern do you see?</p>
                  <div className="space-y-2">
                    {[
                      'Days are getting LONGER ☀️',
                      'Days are getting SHORTER 🌙',
                      'Days are staying the SAME ➡️',
                    ].map(option => (
                      <button
                        key={option}
                        onClick={() => {
                          if (option.includes('LONGER')) {
                            celebrate('🎉 Correct! Days get longer toward summer!');
                          } else {
                            celebrate('Keep observing! Check if each day has more or less sunlight.');
                          }
                        }}
                        className="w-full bg-white hover:bg-green-200 p-3 rounded-xl font-bold text-green-700 transition-all hover:scale-102 text-left"
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        )}

        {/* Quiz Tab */}
        {activeTab === 'quiz' && (
          <QuizTab
            quizData={anitaQuizData}
            userData={anitaData}
            setUserData={setAnitaData}
            userColor="pink"
          />
        )}
      </div>
    );
  };

  // ============ CELEBRATION OVERLAY ============
  const CelebrationOverlay = () => (
    <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
      <div className="bg-white/95 backdrop-blur-lg rounded-3xl p-8 shadow-2xl transform animate-bounce-in">
        <div className="flex justify-center mb-4">
          {['red', 'yellow', 'blue', 'purple', 'pink'].map((color, i) => (
            <div key={color} style={{ animationDelay: `${i * 0.1}s` }} className="animate-bounce">
              <Pikmin color={color} size={40} />
            </div>
          ))}
        </div>
        <p className="text-2xl font-black text-center text-gray-800">{celebrationMessage}</p>
        <div className="flex justify-center mt-4 gap-2">
          {[...Array(5)].map((_, i) => (
            <span key={i} className="text-3xl animate-spin" style={{ animationDuration: '1s', animationDelay: `${i * 0.2}s` }}>⭐</span>
          ))}
        </div>
      </div>
      <style>{`
        @keyframes bounce-in {
          0% { transform: scale(0); opacity: 0; }
          50% { transform: scale(1.1); }
          100% { transform: scale(1); opacity: 1; }
        }
        .animate-bounce-in { animation: bounce-in 0.5s ease-out; }
      `}</style>
    </div>
  );

  // ============ RENDER ============
  return (
    <div className="font-sans">
      {activeUser === null && <HomeScreen />}
      {activeUser === 'matias' && <MatiasDashboard />}
      {activeUser === 'anita' && <AnitaDashboard />}
      {showCelebration && <CelebrationOverlay />}
    </div>
  );
}
