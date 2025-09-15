# Setting up Gemini AI for Akriti Kolam App

To enable the AI-powered features in the Akriti Kolam app, you need to configure the Google Gemini API key.

## 🔑 Getting Your Gemini API Key

1. **Visit Google AI Studio**: Go to [https://aistudio.google.com/](https://aistudio.google.com/)

2. **Create/Sign in to Google Account**: Use your Google account to sign in

3. **Get API Key**:
   - Click on "Get API Key" 
   - Create a new API key for your project
   - Copy the generated API key

## ⚙️ Configuration

### Option 1: Environment Variable (Recommended)
1. Create or update the `.env` file in the frontend directory:
```bash
# Add this line to your .env file
EXPO_PUBLIC_GEMINI_API_KEY=YOUR_ACTUAL_API_KEY_HERE
```

### Option 2: Direct Configuration (For Testing)
1. Open `frontend/services/geminiAI.ts`
2. Replace the API key line:
```typescript
const GEMINI_API_KEY = 'YOUR_ACTUAL_API_KEY_HERE';
```

## 🚀 Testing the Setup

1. **Restart the development server**:
```bash
npx expo start --clear
```

2. **Test AI Features**:
   - **Image Analysis**: Upload a Kolam image in the Camera section
   - **Pattern Generation**: Try creating a Kolam in the Generator
   - **Mathematical Explanations**: Tap on any mathematical concept throughout the app

## ✨ AI-Powered Features

With Gemini API configured, you'll have access to:

### 🔍 **Intelligent Image Analysis**
- Real Kolam pattern recognition
- Detailed mathematical analysis
- Cultural significance explanations
- Construction step recommendations

### 🎨 **AI Pattern Generation** 
- Custom Kolam creation based on parameters
- Mathematically accurate patterns
- Traditional design principles
- SVG code generation

### 📚 **Interactive Learning**
- Mathematical concept explanations
- Context-aware educational content
- Cultural heritage information
- Pattern construction guidance

## 🛠️ Troubleshooting

### API Key Issues
- ✅ Ensure your API key is valid and active
- ✅ Check for any trailing spaces in the key
- ✅ Verify the key has proper permissions
- ✅ Make sure you've restarted the app after adding the key

### Network Issues
- The app gracefully falls back to offline mode if AI is unavailable
- Sample data and mock responses are provided for testing

### Rate Limiting
- Gemini API has usage limits
- The app implements proper error handling for rate limit scenarios

## 🌟 Benefits of AI Integration

1. **Authentic Pattern Recognition**: Real AI analysis of traditional patterns
2. **Educational Value**: Dynamic mathematical explanations
3. **Cultural Preservation**: Accurate information about Kolam heritage
4. **Interactive Learning**: Engaging educational experience
5. **Personalized Content**: Responses tailored to specific patterns

## 🔒 Security Note

- Never commit API keys to version control
- Use environment variables for production
- Consider implementing server-side API calls for production apps
- Monitor your API usage in Google Cloud Console

## 📱 Offline Mode

The app works fully offline even without the Gemini API:
- Pre-loaded sample analyses
- Mock pattern generation
- Cached educational content
- All SVG Kolam patterns available locally

---

**Happy Learning with Akriti! 🕉️✨**

*Discover the mathematics in art, preserve cultural heritage, and create beautiful patterns with AI-powered insights.*