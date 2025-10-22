# Aura Balance - Quick Reference Guide

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start Metro bundler
npx react-native start --reset-cache

# 3. Run app (new terminal)
npx react-native run-android
```

---

## 📚 Key Libraries

| Library | Version | Purpose |
|---------|---------|---------|
| `react-native` | 0.76.1 | Core framework |
| `react-native-vision-camera` | ^4.6.1 | Camera access |
| `vision-camera-face-detector` | ^1.0.0 | Face detection plugin |
| `@react-native-ml-kit/face-detection` | ^1.0.0 | ML Kit face analysis |
| `typescript` | 5.0.4 | Type safety |

---

## 📁 File Structure & Purpose

### Core Files
```
App.tsx                 → Main app, navigation, state management
index.js                → App entry point
package.json            → Dependencies list
```

### Screens
```
src/screens/
  DashboardScreen.tsx   → Home screen with branding
```

### Components
```
src/components/
  CameraView.tsx        → Camera + face detection
  WellnessPanel.tsx     → Tips, music, activities
  AllWellnessTips.tsx   → All moods tips view
```

### Logic & Data
```
src/hooks/
  useMoodDetection.ts   → Face → Mood logic

src/utils/
  moodMapping.ts        → Expression analysis algorithm
  wellnessData.ts       → Tips, music, activities database

src/services/
  musicService.ts       → Music playback (simulated)
```

---

## 🔄 Complete Workflow

### 1. App Launch
```
User opens app
  ↓
App.tsx loads
  ↓
DashboardScreen shows
```

### 2. Start Detection
```
User clicks "Start Detection"
  ↓
CameraView activates
  ↓
Camera requests permission
  ↓
Camera starts (front facing)
```

### 3. Mood Detection (Every 2 seconds)
```
Camera captures frame
  ↓
useMoodDetection receives frame
  ↓
ML Kit detects face + features
  ↓
moodMapping analyzes expression
  ↓
Returns mood (e.g., "Happy")
  ↓
CameraView updates display
  ↓
App.tsx stores current mood
```

### 4. View Wellness
```
User clicks "💚 Wellness & Tips"
  ↓
App.tsx opens modal
  ↓
WellnessPanel renders with mood
  ↓
Shows: Mood banner, Tips, Music, Activities
```

### 5. View All Tips
```
User clicks "View All Tips →"
  ↓
WellnessPanel opens popup modal
  ↓
Displays all tips for current mood
  ↓
Scrollable list with numbers
```

### 6. Play Music
```
User clicks "Play Music"
  ↓
WellnessPanel calls onPlayMusic()
  ↓
App.tsx calls musicService.playMoodMusic()
  ↓
Simulated playback starts
  ↓
UI updates: Button, animation, status
```

---

## 🎭 Mood Detection Algorithm

```typescript
// In moodMapping.ts

if (smileProb > 0.8 && bothEyesOpen)
  → "Very Happy" 😄

else if (smileProb > 0.5)
  → "Happy" 😊

else if (smileProb > 0.3)
  → "Content" 🙂

else if (leftEye < 0.3 || rightEye < 0.3)
  → "Tired" 😴

else if (smileProb < 0.2)
  → "Sad" or "Unhappy" 😔

else
  → "Neutral" 😐
```

**Input Data**:
- `smilingProbability` (0.0 - 1.0)
- `leftEyeOpenProbability` (0.0 - 1.0)
- `rightEyeOpenProbability` (0.0 - 1.0)

**Output**: Mood string

---

## 🗂️ Wellness Data Structure

```typescript
// wellnessData.ts

{
  'Happy': {
    mood: 'Happy',
    color: '#FFD700',    // Gold
    tips: [
      'Share your positivity...',
      'Document this moment...',
      // 3 more tips (5 total)
    ],
    music: {
      name: 'Uplifting Pop & Dance',
      description: 'Energetic beats...',
      playlist: [
        'Happy - Pharrell Williams',
        // More songs
      ]
    },
    activities: [
      'Call a friend...',
      'Dance to music...',
      // 3 more (5 total)
    ]
  },
  // ... 7 more moods
}
```

**8 Moods Covered**:
1. Very Happy
2. Happy
3. Content
4. Calm
5. Neutral
6. Tired
7. Unhappy
8. Sad

---

## 📱 Screen Navigation

```
Dashboard
  ├─→ Camera View (Start Detection)
  │     └─→ Wellness Panel (Wellness & Tips)
  │           └─→ Tips Modal (View All Tips)
  │
  └─→ All Tips Modal (View Wellness Tips)
```

**Back Navigation**:
- Camera → Dashboard: "← Back" button
- Modal → Screen: "✕" button or backdrop tap

---

## 🎨 UI Components

### App.tsx
```tsx
<SafeAreaView>
  {currentScreen === 'dashboard' ? (
    <DashboardScreen />
  ) : (
    <CameraView />
  )}
  
  <Modal visible={showWellness}>
    {currentScreen === 'dashboard' ? (
      <AllWellnessTips />
    ) : (
      <WellnessPanel mood={currentMood} />
    )}
  </Modal>
</SafeAreaView>
```

### WellnessPanel.tsx
```tsx
<ScrollView>
  {/* Mood Banner - colored */}
  <View backgroundColor={moodColor}>
    <Text>😊 Happy</Text>
  </View>
  
  {/* Tip Preview - clickable */}
  <View onPress={openTipsModal}>
    <Text>5 tips available</Text>
    <Button>View All Tips →</Button>
  </View>
  
  {/* Music Card */}
  <View>
    <Text>Music: {name}</Text>
    <Button onPress={playMusic}>
      {isPlaying ? 'Pause' : 'Play'}
    </Button>
  </View>
  
  {/* Activities */}
  <View>
    {activities.map(...)}
  </View>
</ScrollView>

{/* Tips Popup */}
<Modal visible={showTipsModal}>
  <View>
    {tips.map((tip, i) => (
      <View key={i}>
        <Text>{i + 1}</Text>
        <Text>{tip}</Text>
      </View>
    ))}
  </View>
</Modal>
```

---

## 🐛 Common Issues & Fixes

### Camera Not Working
```bash
# Check permissions
Settings → Apps → FaceMoodApp → Permissions → Camera → Allow

# Or reinstall
npx react-native run-android
```

### Modal Blank/Empty
```bash
# Clear cache
npx react-native start --reset-cache

# Reload app
Press 'r' in Metro terminal
```

### Face Not Detecting
- Ensure good lighting
- Position face in center
- Face should be 30-50cm from camera
- Try smiling/moving

### Build Errors
```bash
# Android
cd android && gradlew clean && cd ..

# iOS
cd ios && pod install && cd ..

# Then rebuild
npx react-native run-android
```

---

## ⚙️ Configuration Files

### package.json
```json
{
  "name": "FaceMoodApp",
  "dependencies": {
    "react": "18.3.1",
    "react-native": "0.76.1",
    "react-native-vision-camera": "^4.6.1",
    "vision-camera-face-detector": "^1.0.0",
    "@react-native-ml-kit/face-detection": "^1.0.0"
  }
}
```

### AndroidManifest.xml
```xml
<uses-permission android:name="android.permission.CAMERA" />
<uses-permission android:name="android.permission.RECORD_AUDIO" />
```

### Info.plist (iOS)
```xml
<key>NSCameraUsageDescription</key>
<string>Detect mood through facial expressions</string>
```

---

## 🎯 Key Functions

### App.tsx
```typescript
handleMoodChange(mood: string)     // Update current mood
handlePlayMusic()                  // Toggle music
handleStartDetection()             // Navigate to camera
handleViewWellness()               // Open wellness modal
handleBackToDashboard()            // Go back home
```

### CameraView.tsx
```typescript
requestCameraPermission()          // Get camera access
takePhoto()                        // Capture frame
```

### useMoodDetection.ts
```typescript
useMoodDetection(frameUri)         // Detect mood from frame
  → detectFaces()                  // ML Kit detection
  → analyzeExpression()            // Mood calculation
  → return mood                    // Output
```

### moodMapping.ts
```typescript
analyzeExpression(faces)           // Face → Mood
  → Check smile probability
  → Check eye open probabilities
  → Return mood string
```

### wellnessData.ts
```typescript
getWellnessTip(mood)               // Get data for mood
  → Return WellnessTip object
```

---

## 📊 State Management

### App.tsx State
```typescript
const [currentScreen, setCurrentScreen] = useState('dashboard');
const [showWellness, setShowWellness] = useState(false);
const [isPlayingMusic, setIsPlayingMusic] = useState(false);
const [currentMood, setCurrentMood] = useState('Neutral');
```

### WellnessPanel.tsx State
```typescript
const [wellnessTip, setWellnessTip] = useState(getWellnessTip(mood));
const [showTipsModal, setShowTipsModal] = useState(false);
```

### CameraView.tsx State
```typescript
const [hasPermission, setHasPermission] = useState(false);
const [frameUri, setFrameUri] = useState(null);
```

---

## 🎨 Color Palette

```
Primary Gradient: #667eea → #764ba2
Accent Green: #4CAF50
Background: #f5f5f5

Mood Colors:
  Very Happy: #FF69B4 (Hot Pink)
  Happy: #FFD700 (Gold)
  Content: #87CEEB (Sky Blue)
  Calm: #90EE90 (Light Green)
  Neutral: #D3D3D3 (Light Gray)
  Tired: #9370DB (Medium Purple)
  Unhappy: #F4A460 (Sandy Brown)
  Sad: #4682B4 (Steel Blue)
```

---

## 📱 Commands Cheat Sheet

```bash
# Development
npm start              # Start Metro
npm run android        # Build & run Android
npm run ios            # Build & run iOS

# Maintenance
npm install            # Install dependencies
npm update             # Update packages
npm outdated           # Check outdated packages

# Debugging
npx react-native log-android    # View Android logs
npx react-native log-ios        # View iOS logs

# Clean & Reset
npx react-native start --reset-cache
watchman watch-del-all
rm -rf node_modules && npm install

# Android specific
cd android && gradlew clean && cd ..
adb devices                     # List devices
adb logcat | grep ReactNative   # Filter logs

# iOS specific
cd ios && pod install && cd ..
xcrun simctl list devices       # List simulators
```

---

## 📖 Documentation Files

```
COMPLETE_DOCUMENTATION.md          ← Full detailed guide
QUICK_REFERENCE.md                 ← This file
WELLNESS_TIPS_MODAL_FEATURE.md     ← Tips modal feature
MODAL_DATA_VISIBILITY_FIX.md       ← Modal fix notes
DEBUG_MODAL_NOT_OPENING.md         ← Debug guide
PRODUCTION_BUILD_GUIDE.md          ← Build instructions
```

---

## ✅ Testing Checklist

### Essential Tests
- [ ] App launches successfully
- [ ] Camera permission granted
- [ ] Face detection works
- [ ] Mood changes with expressions
- [ ] Wellness panel opens
- [ ] Tips modal shows data
- [ ] Music button toggles state
- [ ] Activities display
- [ ] Navigation works
- [ ] All modals close properly

---

## 🚀 Production Deployment

### Before Release
1. Remove debug code (yellow banners, console.logs)
2. Test all features thoroughly
3. Check performance on real devices
4. Verify permissions on all platforms
5. Generate release builds
6. Test release builds
7. Prepare app store assets

### Build Release

**Android**:
```bash
cd android
gradlew assembleRelease
# APK: android/app/build/outputs/apk/release/
```

**iOS**:
```bash
# In Xcode: Product → Archive
```

---

**Last Updated**: October 22, 2025
**App Version**: 1.0.0
**Status**: Production Ready ✅
