# RegexGlass - Premium Regex Tester

A modern, premium regex testing application with a beautiful glassmorphic UI built with React, TypeScript, and TailwindCSS.

## Features

- 🎨 **Glassmorphic UI** - Beautiful frosted glass design with cyan accents
- ⚡ **Real-time Testing** - Instant regex evaluation as you type
- 🎯 **Match Highlighting** - Visual highlighting of all matches in cyan
- 🚩 **Advanced Flags** - Support for all regex flags (g, i, m, s, u, y)
- 📚 **Example Library** - Pre-loaded regex patterns for common use cases
- 📜 **History Tracking** - Automatic saving of tested patterns
- ⚙️ **Settings Panel** - Customize your experience
- 📋 **Copy to Clipboard** - Easy copying of patterns and matches
- 🎭 **Smooth Animations** - Framer Motion powered transitions
- 📱 **Responsive Design** - Works on desktop and mobile

## Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type safety
- **TailwindCSS v3** - Styling with glassmorphism
- **Framer Motion** - Animations
- **React Router** - Navigation
- **React Icons** - Icons
- **Vite** - Build tool

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## Build

```bash
npm run build
```

## Preview Production Build

```bash
npm run preview
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.tsx
│   ├── Footer.tsx
│   ├── RegexInput.tsx
│   ├── TextInput.tsx
│   ├── MatchResults.tsx
│   ├── FlagToggle.tsx
│   ├── ExampleCard.tsx
│   ├── HistoryItem.tsx
│   ├── SettingsPanel.tsx
│   └── ToastNotification.tsx
├── pages/              # Page components
│   ├── HomePage.tsx
│   ├── ExamplesPage.tsx
│   ├── HistoryPage.tsx
│   └── SettingsPage.tsx
├── utils/              # Utility functions
│   ├── regexEvaluator.ts
│   ├── highlightMatches.ts
│   ├── clipboard.ts
│   └── storage.ts
├── hooks/              # Custom React hooks
│   └── useLocalStorage.ts
├── App.tsx             # Main app component
└── main.tsx            # Entry point
```

## Pages

### Home (Tester)
- Main regex testing interface
- Real-time pattern evaluation
- Match highlighting and results
- Flag toggles
- Quick actions

### Examples
- Pre-loaded regex patterns
- Categories: Email, URL, Phone, Date, Color, Network, Finance, HTML, Social
- Click to load into tester

### History
- View all tested patterns
- Load previous patterns
- Copy or delete items
- Clear all history

### Settings
- Configure default flags
- Adjust font size
- Toggle auto-save
- Enable/disable animations

## Color Scheme

- **Primary Background**: `#121212` (dark charcoal)
- **Accent**: `#00BFFF` (cyan)
- **Text**: `#F0F0F0` (light gray)
- **Error**: `#FF4B4B` (red)

## Glassmorphism Style

- Semi-transparent cards: `bg-white/10`
- Backdrop blur: `backdrop-blur-lg`
- Borders: `border border-white/20`
- Rounded corners: `rounded-xl`
- Subtle shadows: `shadow-lg`

## License

MIT
