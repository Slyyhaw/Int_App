# State Housing Company - Local Development Setup

## Prerequisites

Before you begin, make sure you have the following installed on your PC:

1. **Node.js** (version 18 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **Git** (for version control)
   - Download from: https://git-scm.com/
   - Verify installation: `git --version`

3. **VS Code** (recommended editor)
   - Download from: https://code.visualstudio.com/

4. **Expo CLI** (for running the app)
   - Install globally: `npm install -g @expo/cli`

## Setup Instructions

### 1. Download the Project Files

1. Create a new folder on your PC (e.g., `state-housing-app`)
2. Copy all the project files from Bolt into this folder
3. Open the folder in VS Code

### 2. Install Dependencies

Open a terminal in VS Code (Terminal → New Terminal) and run:

```bash
npm install
```

This will install all the required packages for your app.

### 3. Install Recommended VS Code Extensions

VS Code will automatically suggest installing recommended extensions when you open the project. Click "Install All" when prompted, or install them manually:

- Expo Tools
- TypeScript and JavaScript Language Features
- Prettier - Code formatter
- ESLint

### 4. Start the Development Server

In the terminal, run:

```bash
npm run dev
```

This will start the Expo development server.

### 5. View Your App

After starting the dev server, you have several options:

#### Option A: Web Browser (Easiest)
- Press `w` in the terminal to open in web browser
- Your app will open at `http://localhost:8081`

#### Option B: Mobile Device (Recommended for testing)
1. Install **Expo Go** app on your phone:
   - iOS: Download from App Store
   - Android: Download from Google Play Store

2. Scan the QR code shown in the terminal with:
   - iOS: Camera app
   - Android: Expo Go app

#### Option C: iOS Simulator (Mac only)
- Press `i` in the terminal to open iOS Simulator

#### Option D: Android Emulator
- Set up Android Studio and emulator
- Press `a` in the terminal to open Android emulator

## Development Workflow

### Making Changes
- Edit any file in VS Code
- Save the file (Ctrl+S / Cmd+S)
- The app will automatically reload with your changes

### Useful Commands
- `npm run dev` - Start development server
- `npm run build:web` - Build for web deployment
- `npm run lint` - Check code quality

### Project Structure
```
state-housing-app/
├── app/                    # App screens and navigation
│   ├── (tabs)/            # Tab-based screens
│   │   ├── index.tsx      # Home screen
│   │   ├── search.tsx     # Search screen
│   │   ├── support.tsx    # Support screen
│   │   └── profile.tsx    # Profile screen
│   ├── _layout.tsx        # Root layout
│   └── +not-found.tsx     # 404 screen
├── hooks/                 # Custom React hooks
├── assets/                # Images and static files
└── package.json           # Dependencies and scripts
```

## Troubleshooting

### Common Issues

1. **"Module not found" errors**
   - Run `npm install` to ensure all dependencies are installed
   - Restart the development server

2. **Port already in use**
   - Kill any running processes on port 8081
   - Or use a different port: `npx expo start --port 8082`

3. **QR code not working**
   - Make sure your phone and computer are on the same WiFi network
   - Try using the tunnel option: `npx expo start --tunnel`

4. **TypeScript errors**
   - VS Code should automatically detect TypeScript
   - Install TypeScript globally if needed: `npm install -g typescript`

### Getting Help

If you encounter any issues:
1. Check the Expo documentation: https://docs.expo.dev/
2. Search for solutions on Stack Overflow
3. Check the React Native documentation: https://reactnative.dev/

## Next Steps

Once you have the app running locally, you can:
- Customize the design and colors
- Add new features and screens
- Test on different devices
- Deploy to app stores when ready

Happy coding! 🚀