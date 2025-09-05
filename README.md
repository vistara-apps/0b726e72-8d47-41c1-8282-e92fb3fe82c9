# Zara's Rights Cards

**Your Pocket Legal Companion: Know it. Show it. Instantly.**

A mobile-first Next.js application providing instant, state-specific legal rights and de-escalation scripts for interactions with law enforcement.

## 🚀 Features

### Core Features

1. **State-Specific Rights & Scripts**
   - Provides concise, mobile-optimized guides detailing user rights during police interactions
   - Tailored to the user's current state with pre-written 'what to say' scripts
   - Includes 'do's and don'ts' for effective communication

2. **Emergency Action Tools (Record & Alert)**
   - Quick audio/video recording of interactions
   - Pre-configured emergency alerts with location to trusted contacts
   - Browser notifications for alert confirmations

3. **Location-Based Personalization**
   - Automatic location detection using device GPS
   - Serves relevant state-specific legal information
   - Fallback to manual state selection

4. **Multilingual Support (English/Spanish)**
   - All legal rights, scripts, and instructions available in both languages
   - Clear, jargon-free language for accessibility

5. **Shareable Card Generation**
   - Auto-generates concise 'Know Your Rights' cards
   - PDF download functionality
   - Shareable links for spreading awareness

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom design system
- **UI Components**: Custom components with Lucide React icons
- **Web3 Integration**: Coinbase OnchainKit for Base Mini App support
- **PDF Generation**: jsPDF + html2canvas
- **State Management**: React hooks
- **API**: RESTful API routes with Next.js

## 📱 Base Mini App Integration

This application is built as a Base Mini App, leveraging:
- Coinbase OnchainKit for seamless integration
- MiniKit for frame-ready functionality
- Optimized for mobile-first experience
- Web3-ready architecture for future enhancements

## 🏗 Architecture

### Data Model

- **User**: Stores preferences, contacts, and location settings
- **LegalGuide**: State-specific legal content and scripts
- **InteractionLog**: Records of user interactions and recordings
- **ShareableCard**: Generated rights cards for sharing
- **LocationData**: Geographic information and coordinates

### API Endpoints

- `/api/legal-guides` - CRUD operations for legal guides
- `/api/location` - Location detection and reverse geocoding
- `/api/cards` - Shareable card management
- `/api/alerts` - Emergency alert system

### Services

- **ApiService**: Centralized API communication
- **LocationService**: GPS and location management
- **Geolocation utilities**: Distance calculation and location tracking

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd zaras-rights-cards
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

## 📖 Usage

### Basic Flow

1. **Location Detection**: App automatically detects user's location
2. **Rights Display**: Shows state-specific legal rights and scripts
3. **Card Generation**: Create shareable rights cards
4. **Emergency Tools**: Record interactions and send alerts
5. **Share & Download**: Share cards or download as PDF

### Emergency Features

- **Quick Recording**: Tap to start audio/video recording
- **Emergency Alert**: Send location and situation to contacts
- **Rights Reference**: Quick access to legal scripts

## 🎨 Design System

### Colors
- **Primary**: Blue (#3B82F6)
- **Accent**: Green (#10B981) 
- **Background**: Light gray (#F8FAFC)
- **Surface**: White (#FFFFFF)
- **Text**: Dark blue (#1E293B)

### Components
- **Header**: Language switcher and branding
- **InfoCard**: Rights, scripts, and warnings display
- **IconButton**: Action buttons with variants
- **ShareableCardPreview**: Card generation and sharing
- **EmergencyTools**: Recording and alert functionality

## 🌐 Internationalization

The app supports English and Spanish with:
- Complete UI translation
- Localized legal content
- Cultural considerations for legal terminology
- Right-to-left text support ready

## 🔒 Privacy & Security

- **Local Storage**: Sensitive data stored locally when possible
- **Secure Recording**: Audio/video handled with user permissions
- **Location Privacy**: GPS data used only for legal guide selection
- **No Tracking**: Minimal data collection focused on functionality

## 🚀 Deployment

### Vercel (Recommended)

1. Connect your GitHub repository to Vercel
2. Configure environment variables
3. Deploy automatically on push to main

### Manual Deployment

```bash
npm run build
npm start
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 Legal Disclaimer

This application provides general legal information and should not be considered legal advice. Users should consult with qualified attorneys for specific legal situations. The information provided may not be current or applicable to all jurisdictions.

## 📞 Support

For support, please open an issue on GitHub or contact the development team.

## 📜 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Built with ❤️ for civil rights awareness and community safety**
