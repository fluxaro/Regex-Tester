# RegexGlass - Quick Start Guide

## 🚀 Get Started in 3 Steps

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The app will be available at [http://localhost:5173](http://localhost:5173)

### 3. Build for Production
```bash
npm run build
npm run preview
```

## 🎨 Features Overview

### Main Tester (Home Page)
- Enter your regex pattern in the top input
- Add test text in the textarea
- Toggle regex flags (g, i, m, s, u, y)
- See real-time match highlighting in cyan
- View match count and details

### Examples Page
- Browse 9 pre-loaded regex patterns
- Categories: Email, URL, Phone, Date, Color, Network, Finance, HTML, Social
- Click any card to load it into the tester

### History Page
- View all your tested patterns
- Load previous patterns with one click
- Copy patterns to clipboard
- Delete individual items or clear all

### Settings Page
- Set default regex flags
- Adjust font size (12-20px)
- Toggle auto-save feature
- Enable/disable animations

## 🎯 Usage Tips

1. **Quick Testing**: Start typing a regex pattern and test text - results appear instantly
2. **Use Examples**: Click "Browse Examples" to see common regex patterns
3. **Save History**: Enable auto-save in settings to keep track of all your tests
4. **Copy Results**: Click "Copy Matches" to copy all matched text to clipboard
5. **Keyboard Friendly**: Tab through inputs for quick navigation

## 🎨 Glassmorphic Design

The app features a premium glassmorphic UI with:
- Dark background (#121212)
- Frosted glass cards (semi-transparent with backdrop blur)
- Cyan accent color (#00BFFF) for highlights
- Smooth animations powered by Framer Motion
- Responsive design for all screen sizes

## 📦 Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/         # Main page components
├── utils/         # Helper functions
├── hooks/         # Custom React hooks
└── App.tsx        # Main app with routing
```

## 🔧 Customization

### Change Accent Color
Edit `regex/tailwind.config.js`:
```js
colors: {
  accent: '#00BFFF', // Change this to your preferred color
}
```

### Modify Examples
Edit `regex/src/pages/ExamplesPage.tsx` to add/remove examples.

## 🐛 Troubleshooting

**No styling visible?**
- Make sure TailwindCSS is properly installed
- Run `npm install` again
- Clear browser cache

**Build errors?**
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again
- Check Node.js version (v18+ recommended)

## 📝 License

MIT - Feel free to use this project for personal or commercial purposes!
