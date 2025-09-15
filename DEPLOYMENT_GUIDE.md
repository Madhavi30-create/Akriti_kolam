# 🎨 Akriti Kolam - Complete Deployment Guide

## 📋 Overview
This enhanced Akriti Kolam application now includes **AI-powered features** using Google Gemini API, providing authentic Kolam pattern generation, intelligent image analysis, and educational mathematical insights.

## 🚀 Quick Setup

### Prerequisites
- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **Python** (v3.8 or higher) - [Download here](https://python.org/)
- **Git** - [Download here](https://git-scm.com/)
- **Google Gemini API Key** - [Get here](https://aistudio.google.com/)

### 1. Clone Repository
```bash
git clone https://github.com/Madhavi30-create/Akriti_kolam.git
cd Akriti_kolam
```

### 2. Backend Setup
```bash
cd backend
pip install -r requirements_simplified.txt

# Set up environment variables
echo "GEMINI_API_KEY=your_gemini_api_key_here" > .env

# Start backend server
python simple_server.py
```

### 3. Frontend Setup
```bash
cd frontend
npm install

# Install Expo CLI globally (if not already installed)
npm install -g @expo/cli

# Start frontend development server
npx expo start --web
```

## 🔑 API Configuration

### Gemini API Setup
1. Visit [Google AI Studio](https://aistudio.google.com/)
2. Create/sign in to your Google account
3. Generate an API key
4. Add to `backend/.env`:
   ```
   GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```
5. Also add to `frontend/.env`:
   ```
   EXPO_PUBLIC_GEMINI_API_KEY=AIzaSyXXXXXXXXXXXXXXXXXXXXXXXXXXX
   ```

## 🌐 Application URLs

Once both services are running:

- **Frontend (Web)**: http://localhost:8081
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Health Check**: http://localhost:8000/api/health

## 📱 Mobile Development

### For Mobile Testing:
1. Install **Expo Go** on your mobile device
2. Scan the QR code displayed in terminal
3. App will load on your device

### For Production Build:
```bash
cd frontend
npx expo build:web        # For web deployment
npx expo build:android    # For Android APK
npx expo build:ios        # For iOS (requires Mac)
```

## 🎯 New Features Implemented

### ✨ AI-Powered Generation
- **Real Gemini AI Integration**: Authentic Kolam patterns
- **Mathematical Precision**: Based on traditional principles
- **Cultural Authenticity**: Respects Tamil heritage

### 🔍 Enhanced Analysis
- **Image Recognition**: Upload/capture Kolam photos
- **Pattern Recreation**: AI recreates digital versions
- **Step-by-Step Instructions**: Learn construction methods

### 🏠 Improved Home Page
- **Individual Popups**: Each Kolam opens in detailed modal
- **Mathematical Concepts**: Clickable terms with crisp explanations
- **Cultural Context**: Regional and historical information

### 📐 Educational Features
- **Interactive Math**: Tap any mathematical concept
- **Formula-Based Learning**: Precise mathematical explanations
- **Construction Guidance**: Professional step-by-step tutorials

## 🐛 Troubleshooting

### Common Issues:

**Backend won't start:**
```bash
# Check Python version
python --version

# Install dependencies manually
pip install fastapi uvicorn python-dotenv requests pydantic

# Check if port 8000 is available
netstat -an | find "8000"
```

**Frontend build errors:**
```bash
# Clear cache and reinstall
npm cache clean --force
rm -rf node_modules package-lock.json
npm install

# Update Expo CLI
npm install -g @expo/cli@latest
```

**Gemini API not working:**
- Verify API key is correct and active
- Check internet connection
- API has usage limits - monitor in Google Cloud Console
- App has graceful fallbacks to mock data

## 🚀 Production Deployment

### Backend (FastAPI)
```bash
# Using Gunicorn for production
pip install gunicorn
gunicorn simple_server:app --host 0.0.0.0 --port 8000

# Using Docker
docker build -t akriti-backend .
docker run -p 8000:8000 akriti-backend
```

### Frontend (React Native Web)
```bash
# Build for production
npx expo export --platform web

# Deploy to Vercel/Netlify
npm install -g vercel
vercel --prod

# Or deploy to GitHub Pages
npm run build
# Upload dist/ folder to hosting service
```

## 📊 Project Structure
```
Akriti_kolam/
├── backend/
│   ├── simple_server.py          # Enhanced FastAPI server with Gemini AI
│   ├── requirements_simplified.txt
│   └── .env                      # API keys and config
├── frontend/
│   ├── app/                      # React Native pages
│   │   ├── index.tsx            # Home with popup modals
│   │   ├── generator.tsx        # AI-powered generation
│   │   └── camera.tsx           # Image analysis with recreation
│   ├── components/              # Reusable components
│   │   ├── ClickableMathTerm.tsx # Interactive math explanations
│   │   └── KolamSVGs.tsx        # SVG pattern components
│   ├── services/
│   │   └── geminiAI.ts          # AI integration service
│   └── package.json
├── tests/                       # Test files
└── README.md                    # Main documentation
```

## 🎓 Educational Value

This application is perfect for:
- **Mathematics Education**: Teaching geometry and symmetry
- **Art Classes**: Learning traditional techniques  
- **Cultural Studies**: Understanding Indian heritage
- **STEM Integration**: Combining art, math, and technology
- **AI/ML Learning**: Understanding practical AI applications

## 🔄 Updates & Maintenance

### Regular Updates:
```bash
# Update dependencies
cd frontend && npm update
cd backend && pip install --upgrade -r requirements_simplified.txt

# Update Expo SDK
npx expo install --fix
```

### Version Control:
```bash
# Check current version
git log --oneline -10

# Create new feature branch
git checkout -b new-feature-name
git commit -m "Add: new feature description"
git push origin new-feature-name
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add: AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📞 Support

For issues or questions:
- **GitHub Issues**: [Create an issue](https://github.com/Madhavi30-create/Akriti_kolam/issues)
- **Email**: Contact repository owner
- **Documentation**: Check README.md and inline code comments

---

## 🎉 Success!

Your enhanced Akriti Kolam application is now ready with:
- ✅ AI-powered pattern generation
- ✅ Intelligent image analysis  
- ✅ Interactive mathematical education
- ✅ Professional UI/UX improvements
- ✅ Cultural authenticity and respect

**Ready for college presentation and production deployment!** 🚀

---

*Built with ❤️ for preserving mathematical beauty in traditional Indian art*