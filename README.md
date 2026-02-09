# Pomodoro Timer App

A modern, interactive Pomodoro Timer application built with **Next.js**, **TypeScript**, and **React**. This productivity tool helps you manage your work and break sessions using the proven Pomodoro Technique.

## Features

- ⏱️ **Countdown Timer** - Visual timer display with minutes and seconds
- 🔄 **Work/Break Sessions** - Automatic switching between work (25 min default) and break (5 min default) sessions
- ⚙️ **Customizable Durations** - Adjust work and break session lengths with intuitive +/- buttons
- ▶️ **Start/Stop/Reset Controls** - Full control over timer operations
- 🎨 **Beautiful UI** - Modern gradient design with smooth animations
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices
- 🔔 **Session Alerts** - Real-time notifications about current session state
- ✅ **Fully Tested** - Comprehensive Jest test suite with 19+ passing tests

## Tech Stack

- **Framework**: [Next.js 16.1.6](https://nextjs.org/) - React meta framework for production
- **Language**: [TypeScript](https://www.typescriptlang.org/) - Type-safe JavaScript
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/) - Utility-first CSS framework
- **Testing**: Jest, React Testing Library, @testing-library/user-event
- **Code Quality**: ESLint

## Quick Start

### Prerequisites

- **Node.js** v18 or higher
- **npm** or **yarn**

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/learn-nextjs-pomodoro.git
cd learn-nextjs-pomodoro

# Install dependencies
npm install

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server (hot reload) |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm test` | Run tests once |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Generate test coverage report |
| `npm run lint` | Check code quality with ESLint |

## Project Structure

```
src/pomodoro-app/
├── app/                      # Next.js app directory
│   ├── layout.tsx           # Root layout with metadata
│   ├── page.tsx             # Main page with timer logic
│   └── globals.css          # Global styles
├── components/              # React components
│   ├── Alert.tsx            # Alert notifications
│   ├── Button.tsx           # Reusable button component
│   ├── Controls.tsx         # Start/Stop/Reset controls
│   ├── LengthSetting.tsx    # Duration adjustment controls
│   ├── PomodoroTimer.tsx    # Main timer component
│   ├── TimerDisplay.tsx     # Countdown display
│   └── *.test.tsx           # Component tests
├── public/                  # Static assets
├── jest.config.js           # Jest configuration
├── jest.setup.js            # Jest setup file
├── tsconfig.json            # TypeScript configuration
├── next.config.ts           # Next.js configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── postcss.config.mjs       # PostCSS configuration
└── package.json             # Project dependencies
```

## How to Use

1. **Start the Timer** - Click "Start" to begin a 25-minute work session
2. **Adjust Duration** - Use +/- buttons to change work and break durations
3. **Pause/Resume** - Click "Stop" to pause, "Start" again to resume
4. **Reset Session** - Click "Reset" to return to the initial state
5. **Auto-Switch** - Timer automatically switches between work and break sessions

## Testing

This project includes comprehensive tests using Jest and React Testing Library:

```bash
# Run all tests
npm test

# Run tests in watch mode (re-runs on file changes)
npm run test:watch

# Generate coverage report
npm run test:coverage
```

### Test Coverage

- ✅ 19 test cases covering all components
- ✅ User interaction tests
- ✅ Component rendering tests
- ✅ State management tests
- ✅ Integration tests

### Running Tests in VS Code

We recommend installing the [Jest Runner](https://marketplace.visualstudio.com/items?itemName=firsttris.vscode-jest-runner) extension to run tests directly from the editor.

## Component Architecture

### Optimizations

All components are optimized for performance:
- **React.memo** - Prevents unnecessary re-renders
- **useCallback** - Memoized functions to prevent recreation
- **Consistent patterns** - Standardized across all components

### Component Responsibilities

| Component | Purpose |
|-----------|---------|
| **PomodoroTimer** | Main container managing timer state and rendering |
| **TimerDisplay** | Shows countdown and session type (Work/Break) |
| **Controls** | Start, Stop, Reset buttons |
| **LengthSetting** | Adjust work and break durations |
| **Button** | Reusable button with variants (primary, secondary, danger) |
| **Alert** | Session notifications |

## Styling

The project uses:
- **Tailwind CSS** for responsive layout and utility classes
- **Custom CSS** for component-specific styling
- **Gradient backgrounds** for visual appeal
- **Accessible color contrast** for readability

## Deployment

### Deploy to Vercel (Recommended)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

The easiest and fastest way to deploy a Next.js app is using the [Vercel Platform](https://vercel.com).

### Deploy to Other Platforms

This app can be deployed to any platform that supports Node.js:
- Netlify
- Railway
- Render
- Digital Ocean
- AWS Amplify
- Google Cloud Run
- Docker containers

See the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Future Enhancements

- 🔊 Sound notifications when sessions end
- 🌙 Dark mode support
- 📊 Session history and statistics
- ⏲️ Multiple timer presets
- 🎛️ Volume control for notifications
- 💾 LocalStorage persistence for settings
- 📤 Export session logs

## Contributing

Contributions are welcome! Please see [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Write/update tests
5. Commit your changes (`git commit -m 'Add amazing feature'`)
6. Push to the branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

Created as a learning project with Next.js and GitHub Copilot.

## Acknowledgments

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Testing Library](https://testing-library.com)
- [Pomodoro Technique](https://en.wikipedia.org/wiki/Pomodoro_Technique)

## Support & Issues

If you encounter any issues or have suggestions, please [open an issue](https://github.com/yourusername/learn-nextjs-pomodoro/issues) on GitHub.

## Roadmap

- [ ] Add sound notifications
- [ ] Implement dark mode
- [ ] Add session history
- [ ] Create mobile app with React Native
- [ ] Add notification badges
- [ ] Implement custom presets

---

**Made by [Your Name](#)** | [Portfolio](#) | [LinkedIn](#)

⭐ If you like this project, please consider starring it on GitHub!
