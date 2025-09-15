# आकृति (Akriti) - Kolam Art Explorer

An innovative mobile application that bridges traditional Indian art with modern technology, allowing users to analyze, learn, and generate beautiful Kolam patterns while understanding their mathematical foundations.

## 🎨 About Kolam

Kolam is a traditional form of decorative art drawn by using rice flour or chalk powder, primarily practiced in South India. These geometric patterns represent:

- **Mathematical Beauty**: Complex symmetries, fractals, and geometric principles
- **Cultural Heritage**: 5000+ years of tradition and spiritual significance  
- **Daily Ritual**: Created fresh every morning to welcome prosperity
- **Educational Value**: Teaching geometry, symmetry, and pattern recognition

## ✨ Features

### 🔍 **Kolam Analysis**
- **Image Recognition**: Upload or capture Kolam photos for analysis
- **Mathematical Analysis**: Detect lines, dots, symmetry patterns, and complexity levels
- **Cultural Insights**: Learn about historical and regional significance
- **Offline Mode**: Basic analysis available without internet connection

### 🎯 **Interactive Learning**
- **Step-by-Step Tutorials**: Learn to draw traditional patterns
- **Mathematical Principles**: Understand the geometry behind the art
- **Animated Guides**: Visual demonstrations of construction techniques
- **Progress Tracking**: Follow your learning journey

### 🎨 **Pattern Generator**
- **AI-Powered Creation**: Generate unique Kolam designs
- **Customizable Parameters**: Grid size, symmetry type, complexity level
- **Mathematical Foundation**: Based on authentic geometric principles
- **Export Options**: Save and share your creations

### 📱 **Gallery & Collection**
- **Traditional Designs**: Curated collection of authentic patterns
- **Regional Variations**: Explore different styles from across India
- **Detailed Information**: Mathematical principles and cultural context
- **Filter & Search**: Find patterns by type, region, or complexity

## 🛠 Technical Stack

- **Frontend**: React Native with Expo
- **Navigation**: Expo Router
- **UI Components**: Native components with custom styling
- **Image Processing**: Expo Image Picker & Camera
- **Offline Support**: Local data storage and sample content
- **Vector Graphics**: SVG-based pattern rendering

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo CLI
- iOS Simulator or Android Emulator (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone [repository-url]
   cd yashmit0472-Akriti_Kolam-1fb909b/frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npx expo start
   ```

4. **Run on device/emulator**
   - iOS: Press `i` or scan QR with Camera app
   - Android: Press `a` or scan QR with Expo Go
   - Web: Press `w` for browser preview

## 📱 App Structure

```
app/
├── index.tsx          # Home screen with featured patterns
├── camera.tsx         # Image capture and analysis
├── gallery.tsx        # Pattern collection browser
├── generator.tsx      # AI pattern generation
├── learn.tsx          # Interactive tutorials
└── about.tsx          # Cultural and historical info

assets/
├── images/
│   ├── kolam-*.svg    # Traditional pattern designs
│   ├── kolam-icon.svg # App icon
│   └── splash-*.svg   # Loading screen graphics
└── fonts/             # Custom typography
```

## 🎨 Design Highlights

### Color Palette
- **Primary**: Deep Maroon (`#8B0000`) - Traditional and elegant
- **Accent**: Golden (`#D4AF37`) - Representing prosperity
- **Background**: Cream (`#FFF8DC`) - Soft and warm
- **Text**: Various browns for hierarchy and readability

### Visual Elements
- **Traditional Patterns**: Authentic Kolam designs
- **Mathematical Overlays**: Grid guides and symmetry indicators
- **Cultural Motifs**: Dot grids, continuous lines, floral elements
- **Modern UI**: Clean cards, smooth animations, intuitive navigation

## 🔧 Configuration

The app supports various environment configurations in `.env`:

```env
EXPO_PUBLIC_BACKEND_URL=http://localhost:8000
EXPO_PUBLIC_APP_NAME=Akriti - Kolam Art
EXPO_PUBLIC_VERSION=1.0.0
```

## 📊 Offline Features

The app works seamlessly offline with:
- **Sample Kolam Collection**: Pre-loaded traditional designs
- **Mock Analysis**: Simulated pattern analysis results
- **Tutorial Content**: Complete learning materials available locally
- **Pattern Generation**: Basic geometric pattern creation

## 📚 Educational Use

Akriti is perfect for:
- **Mathematics Education**: Teaching geometry and symmetry
- **Art Classes**: Learning traditional techniques
- **Cultural Studies**: Understanding Indian heritage
- **STEM Integration**: Combining art, math, and technology

## 🎯 Recent Improvements

✅ **Removed Emergent branding** - Replaced with authentic Kolam theming
✅ **Added traditional Kolam images** - Created SVG patterns (Lotus, Sikku, Pulli)
✅ **Enhanced offline functionality** - Full app experience without backend
✅ **Improved error handling** - Graceful fallbacks and user feedback
✅ **Better cultural authenticity** - Accurate descriptions and terminology
✅ **Mobile-first design** - Optimized for touch interactions

## 📜 Cultural Respect

This app is developed with deep respect for Indian cultural heritage. We strive to:
- Maintain authenticity in patterns and information
- Provide accurate cultural and historical context
- Support traditional artists and communities
- Promote understanding of mathematical concepts in art

---

**आकृति (Akriti)** - *"Shape, form, and beauty in mathematical harmony"*

*Discover the mathematics in art, preserve cultural heritage, and create beautiful patterns with Akriti.*
