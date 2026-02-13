# 💝 Valentine's Day Web App

A beautiful, modern Valentine's Day web application built with React and Vite. Features personalized messages, fun surprises, and easy one-click deployment to Vercel or Netlify.

![Valentine's Day App](https://img.shields.io/badge/Valentine's%20Day-2026-ff69b4?style=for-the-badge)
![React](https://img.shields.io/badge/React-18+-61DAFB?style=for-the-badge&logo=react)
![Vite](https://img.shields.io/badge/Vite-5+-646CFF?style=for-the-badge&logo=vite)

## ✨ Features

- 🎨 **Elegant UI Design** - Soft gradients, glassmorphism effects, and smooth animations
- 🌓 **Dark/Light Mode** - Toggle between themes with persistent preference
- ✅ **Name Validation** - Accepts only alphabetic characters and spaces
- 🎁 **Random Content** - Fetches jokes from Official Joke API with love quote fallbacks
- 📤 **Social Sharing** - Web Share API integration with clipboard fallback
- 📱 **Fully Responsive** - Optimized for mobile, tablet, and desktop
- ⚡ **Fast & Lightweight** - Built with Vite for optimal performance
- 🎭 **Smooth Animations** - Powered by Framer Motion

## 🛠️ Tech Stack

- **Frontend Framework**: React 18+
- **Build Tool**: Vite 5+
- **Animations**: Framer Motion
- **Styling**: Vanilla CSS with CSS Variables
- **APIs**: 
  - [Official Joke API](https://official-joke-api.appspot.com/) - Primary content source
  - [Quotable.io](https://quotable.io/) - Fallback love quotes
- **Fonts**: Google Fonts (Inter)

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm

### Local Development

1. **Clone or download this project**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   - Navigate to `http://localhost:5173`
   - The app will hot-reload as you make changes

### Build for Production

```bash
npm run build
```

The optimized production build will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## 🌐 One-Click Deployment

### Deploy to Vercel (Recommended)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

1. **Push your code to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Deploy to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings:
     - **Build Command**: `npm run build`
     - **Output Directory**: `dist`
   - Click "Deploy"
   - Your app will be live in seconds! 🎉

### Deploy to Netlify

[![Deploy to Netlify](https://www.netlify.com/img/deploy/button.svg)](https://app.netlify.com/start)

**Option 1: Drag & Drop**
1. Run `npm run build`
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
3. Drag the `dist` folder to the upload area
4. Done! ✨

**Option 2: Git Integration**
1. Push your code to GitHub (see Vercel instructions above)
2. Go to [app.netlify.com](https://app.netlify.com)
3. Click "New site from Git"
4. Connect your repository
5. Configure build settings:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
6. Click "Deploy site"

## 📁 Project Structure

```
valentine/
├── public/              # Static assets
├── src/
│   ├── components/      # React components
│   │   ├── NameInput.jsx          # Name input with validation
│   │   ├── PersonalizedMessage.jsx # Greeting card
│   │   ├── GiftReveal.jsx         # API content display
│   │   ├── ShareButton.jsx        # Social sharing
│   │   └── ThemeToggle.jsx        # Dark/light mode toggle
│   ├── App.jsx          # Main app component
│   ├── App.css          # Component styles
│   ├── index.css        # Global styles & theme
│   └── main.jsx         # React entry point
├── index.html           # HTML template
├── package.json         # Dependencies
├── vite.config.js       # Vite configuration
└── README.md           # This file
```

## 🎨 Customization

### Change Colors

Edit CSS variables in `src/index.css`:

```css
:root {
  --button-bg: #d88a9a;        /* Primary button color */
  --text-accent: #c76b7e;      /* Accent text color */
  /* ... more variables */
}
```

### Change API Sources

Edit `src/components/GiftReveal.jsx`:

```javascript
// Switch to quotes as primary source
const fetchContent = async () => {
  let result = await fetchQuote();  // Try quotes first
  if (!result) result = await fetchJoke();  // Jokes as fallback
  // ...
};
```

### Modify Animations

Adjust Framer Motion settings in component files:

```javascript
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6 }}  // Change duration here
>
```

## 🐛 Troubleshooting

### API Not Loading

- **Issue**: Content not displaying
- **Solution**: Check browser console for errors. The app includes fallback quotes if APIs fail.

### Build Errors

- **Issue**: Build fails with dependency errors
- **Solution**: Delete `node_modules` and `package-lock.json`, then run `npm install` again

### Dark Mode Not Persisting

- **Issue**: Theme resets on page reload
- **Solution**: Ensure localStorage is enabled in your browser

## 📝 License

This project is open source and available for personal and commercial use.

## 💖 Credits

- **Design Inspiration**: Modern minimalist UI patterns
- **APIs**: Official Joke API & Quotable.io
- **Fonts**: Google Fonts (Inter)
- **Icons**: Emoji & SVG

---

**Made with ❤️ for Valentine's Day 2026**

Enjoy spreading love and joy! 💝
