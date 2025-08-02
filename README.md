# State Housing Company - Real Estate App

A comprehensive real estate application built with React Native and Expo, featuring property listings, search functionality, user profiles, and real-time support.

## Features

### 🏠 Property Management
- Browse featured and recent properties
- Real-time property data from multiple APIs
- Property search with advanced filters
- Save favorite properties
- Property details with images and amenities

### 🔍 Advanced Search
- Location-based property search
- Filter by price range, property type, and listing type
- Quick search categories (Family Homes, Apartments, Condos, Luxury)
- Search history and suggestions

### 👤 User Profiles
- User authentication and profile management
- Personal dashboard with statistics
- Saved properties and inquiry tracking
- Customizable preferences and settings

### 💬 Customer Support
- Live chat support
- Video calls (Zoom & Google Meet integration)
- Phone and email support
- Help center and FAQ

### 🗄️ Backend Integration
- Supabase database for data persistence
- Real estate API integrations (Realtor.com, Rentals.com)
- User authentication and authorization
- Real-time data synchronization

## Tech Stack

- **Frontend**: React Native with Expo
- **Backend**: Supabase (PostgreSQL)
- **APIs**: Realtor.com API, Google Maps API, Geocoding API
- **Authentication**: Supabase Auth
- **State Management**: React Hooks
- **Navigation**: Expo Router
- **Icons**: Lucide React Native

## Getting Started

### Prerequisites

1. **Node.js** (version 18 or higher)
2. **Expo CLI**: `npm install -g @expo/cli`
3. **Git** for version control
4. **VS Code** (recommended)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd state-housing-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   # Supabase Configuration
   EXPO_PUBLIC_SUPABASE_URL=your_supabase_url_here
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key_here

   # Real Estate API Keys
   EXPO_PUBLIC_REALTOR_API_KEY=your_realtor_api_key_here
   EXPO_PUBLIC_RENTALS_API_KEY=your_rentals_api_key_here

   # Google Maps API
   EXPO_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here

   # Other APIs
   EXPO_PUBLIC_GEOCODING_API_KEY=your_geocoding_api_key_here
   ```

4. **Set up Supabase**
   - Create a new Supabase project
   - Run the migration files in the `supabase/migrations` folder
   - Update your `.env` file with Supabase credentials

5. **Start the development server**
   ```bash
   npm run dev
   ```

### API Setup

#### 1. Supabase Setup
1. Go to [supabase.com](https://supabase.com) and create a new project
2. Copy your project URL and anon key to the `.env` file
3. Run the SQL migrations in your Supabase SQL editor

#### 2. RapidAPI (Realtor.com)
1. Sign up at [rapidapi.com](https://rapidapi.com)
2. Subscribe to the Realtor.com API
3. Copy your API key to the `.env` file

#### 3. Google Maps API
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Enable Maps JavaScript API and Geocoding API
3. Create an API key and add it to the `.env` file

## Project Structure

```
state-housing-app/
├── app/                    # App screens and navigation
│   ├── (tabs)/            # Tab-based screens
│   │   ├── index.tsx      # Home screen with property listings
│   │   ├── search.tsx     # Property search functionality
│   │   ├── support.tsx    # Customer support features
│   │   └── profile.tsx    # User profile and settings
│   ├── _layout.tsx        # Root layout configuration
│   └── +not-found.tsx     # 404 error screen
├── lib/                   # Core libraries and configurations
│   └── supabase.ts        # Supabase client and types
├── services/              # API services and business logic
│   ├── propertyService.ts # Property-related API calls
│   ├── userService.ts     # User authentication and profile
│   ├── favoriteService.ts # Favorites management
│   └── inquiryService.ts  # Property inquiries
├── supabase/              # Database migrations
│   └── migrations/        # SQL migration files
├── hooks/                 # Custom React hooks
├── assets/                # Images and static files
└── package.json           # Dependencies and scripts
```

## Key Features Implementation

### Property Listings
- Fetches real property data from Realtor.com API
- Caches data in Supabase for offline access
- Displays featured and regular properties
- Supports both sale and rental listings

### Search Functionality
- Location-based search using Google Geocoding API
- Advanced filtering by price, type, and features
- Quick search categories for common property types
- Search history and suggestions

### User Management
- Supabase authentication with email/password
- User profiles with personal information
- Statistics tracking (favorites, inquiries, tours)
- Preference management and settings

### Real-time Support
- Live chat interface (ready for integration)
- Video call integration with Zoom and Google Meet
- Direct phone and email contact options
- Help center with FAQ

## Development

### Running the App

```bash
# Start development server
npm run dev

# Run on specific platform
npm run ios     # iOS Simulator
npm run android # Android Emulator
npm run web     # Web browser
```

### Building for Production

```bash
# Build for web
npm run build:web

# Build for all platforms
npm run build
```

### Code Quality

```bash
# Run linting
npm run lint
```

## Deployment

### Web Deployment
The app can be deployed to any static hosting service:
- Netlify
- Vercel
- GitHub Pages
- AWS S3

### Mobile Deployment
For mobile app stores:
1. Use Expo Application Services (EAS)
2. Build native apps for iOS and Android
3. Submit to App Store and Google Play

## API Integration Details

### Realtor.com API
- Property listings for sale and rent
- Property details and images
- Location-based search
- Price and feature filtering

### Google Maps API
- Geocoding for address to coordinates
- Location-based property search
- Map integration (ready for implementation)

### Supabase Features
- User authentication
- Real-time database
- Row Level Security (RLS)
- File storage for images

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## Support

For support and questions:
- 📧 Email: support@statehousing.com
- 📞 Phone: (555) 123-4567
- 🌐 Website: www.statehousing.com

## License

© 2024 State Housing Company. All rights reserved.