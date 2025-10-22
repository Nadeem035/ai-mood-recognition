# Aura Balance - Visual Workflow Diagram

## 📱 Complete App Flow Visualization

```
┌─────────────────────────────────────────────────────────────────┐
│                      USER OPENS APP                             │
│                     (index.js loaded)                           │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                        APP.TSX                                   │
│  State:                                                          │
│    currentScreen = 'dashboard'                                   │
│    showWellness = false                                          │
│    currentMood = 'Neutral'                                       │
│    isPlayingMusic = false                                        │
└──────────────────────────┬──────────────────────────────────────┘
                           │
                           ▼
┌─────────────────────────────────────────────────────────────────┐
│                   DASHBOARDSCREEN.TSX                            │
│  ┌───────────────────────────────────────────────────────────┐  │
│  │  ✨ Aura Balance                                          │  │
│  │  BY BIPS                                                  │  │
│  │  AI-Powered Emotional Wellness Companion                 │  │
│  │                                                           │  │
│  │  ┌─────────────────────────────────────────────────┐     │  │
│  │  │  🎭 Discover Your Mood                          │     │  │
│  │  │                                                 │     │  │
│  │  │  [📸 Start Detection]  ◄─── Option 1           │     │  │
│  │  │  [💚 View Wellness Tips] ◄─── Option 2         │     │  │
│  │  └─────────────────────────────────────────────────┘     │  │
│  │                                                           │  │
│  │  [🎯 Goals]  [💡 Insights]                               │  │
│  └───────────────────────────────────────────────────────────┘  │
└──────────────┬─────────────────────────┬────────────────────────┘
               │                         │
        Option 1: Start                Option 2: View
        Detection                       Wellness Tips
               │                         │
               ▼                         ▼
┌────────────────────────┐    ┌────────────────────────────────┐
│   CAMERAVIEW.TSX       │    │  MODAL: AllWellnessTips.tsx    │
│                        │    │  ┌──────────────────────────┐  │
│  Camera Permission     │    │  │ All Wellness Tips    [✕] │  │
│  ┌──────────────────┐  │    │  ├──────────────────────────┤  │
│  │ Request Camera   │  │    │  │ 😄 Very Happy            │  │
│  │ Access           │  │    │  │   • Tip 1                │  │
│  └────────┬─────────┘  │    │  │   • Tip 2                │  │
│           │            │    │  │   🎵 Music               │  │
│           ▼            │    │  │   🌟 Activities          │  │
│  Permission Granted    │    │  ├──────────────────────────┤  │
│           │            │    │  │ 😊 Happy                 │  │
│           ▼            │    │  │   • Tip 1                │  │
│  ┌──────────────────┐  │    │  │   ...                    │  │
│  │ Front Camera ON  │  │    │  │ (All 8 moods)            │  │
│  │ [Face Box]       │  │    │  └──────────────────────────┘  │
│  └────────┬─────────┘  │    └────────────────────────────────┘
│           │            │
│  Every 2 seconds       │
│           │            │
│           ▼            │
│  ┌──────────────────┐  │
│  │ Capture Frame    │  │
│  │ takePhoto()      │  │
│  └────────┬─────────┘  │
│           │            │
│           ▼            │
│  frameUri = 'file://...'│
└───────────┬────────────┘
            │
            ▼
┌────────────────────────────────────────────────┐
│     HOOKS/USEMOODDETECTION.TS                  │
│  Input: frameUri (string)                      │
│  ┌──────────────────────────────────────────┐  │
│  │ MlkitFaceDetection.detect(frameUri)      │  │
│  └─────────────────┬────────────────────────┘  │
│                    │                            │
│                    ▼                            │
│  ┌──────────────────────────────────────────┐  │
│  │ Face Data Retrieved:                     │  │
│  │  - smilingProbability: 0.75              │  │
│  │  - leftEyeOpenProbability: 0.95          │  │
│  │  - rightEyeOpenProbability: 0.93         │  │
│  │  - bounds: {x, y, width, height}         │  │
│  └─────────────────┬────────────────────────┘  │
│                    │                            │
│                    ▼                            │
│  Send to moodMapping.analyzeExpression()       │
└────────────────────┬───────────────────────────┘
                     │
                     ▼
┌────────────────────────────────────────────────┐
│       UTILS/MOODMAPPING.TS                     │
│  analyzeExpression(faces)                      │
│  ┌──────────────────────────────────────────┐  │
│  │ IF smileProb > 0.8 && eyesOpen           │  │
│  │   → "Very Happy" 😄                      │  │
│  │ ELSE IF smileProb > 0.5                  │  │
│  │   → "Happy" 😊                           │  │
│  │ ELSE IF smileProb > 0.3                  │  │
│  │   → "Content" 🙂                         │  │
│  │ ELSE IF eyeOpen < 0.3                    │  │
│  │   → "Tired" 😴                           │  │
│  │ ELSE IF smileProb < 0.2                  │  │
│  │   → "Sad" 😔                             │  │
│  │ ELSE                                     │  │
│  │   → "Neutral" 😐                         │  │
│  └─────────────────┬────────────────────────┘  │
│                    │                            │
│  Output: mood = "Happy"                        │
└────────────────────┬───────────────────────────┘
                     │
                     ▼
┌────────────────────────────────────────────────┐
│       CAMERAVIEW.TSX (Update)                  │
│  ┌──────────────────────────────────────────┐  │
│  │ Display Detected Mood                    │  │
│  │ ┌──────────────────────────────────────┐ │  │
│  │ │ Your Mood: 😊 Happy                  │ │  │
│  │ └──────────────────────────────────────┘ │  │
│  │                                          │  │
│  │ Call: onMoodChange("Happy")              │  │
│  └─────────────────┬────────────────────────┘  │
└────────────────────┬───────────────────────────┘
                     │
                     ▼
┌────────────────────────────────────────────────┐
│          APP.TSX (State Update)                │
│  handleMoodChange(mood) {                      │
│    setCurrentMood("Happy")                     │
│  }                                             │
└────────────────────┬───────────────────────────┘
                     │
              User clicks
           💚 Wellness & Tips
                     │
                     ▼
┌────────────────────────────────────────────────┐
│          APP.TSX                               │
│  handleViewWellness() {                        │
│    setShowWellness(true)                       │
│  }                                             │
│                                                │
│  Render:                                       │
│  <Modal visible={showWellness}>                │
│    <WellnessPanel                              │
│      mood={currentMood}                        │
│      onPlayMusic={handlePlayMusic}             │
│      isPlaying={isPlayingMusic}                │
│    />                                          │
│  </Modal>                                      │
└────────────────────┬───────────────────────────┘
                     │
                     ▼
┌─────────────────────────────────────────────────────────────┐
│            COMPONENTS/WELLNESSPANEL.TSX                      │
│  Props: mood="Happy", onPlayMusic, isPlaying=false          │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Load Wellness Data                                    │  │
│  │ const tip = getWellnessTip("Happy")                   │  │
│  └──────────────────┬────────────────────────────────────┘  │
│                     │                                        │
│                     ▼                                        │
│  ┌───────────────────────────────────────────────────────┐  │
│  │         UTILS/WELLNESSDATA.TS                         │  │
│  │  getWellnessTip("Happy") → Returns:                   │  │
│  │  {                                                    │  │
│  │    mood: "Happy",                                     │  │
│  │    color: "#FFD700",                                  │  │
│  │    tips: [                                            │  │
│  │      "Share your positivity...",                      │  │
│  │      "Document this moment...",                       │  │
│  │      "Call someone you love...",                      │  │
│  │      "Try a new activity...",                         │  │
│  │      "Express gratitude..."                           │  │
│  │    ],                                                 │  │
│  │    music: {                                           │  │
│  │      name: "Uplifting Pop & Dance",                   │  │
│  │      description: "Energetic beats...",               │  │
│  │      playlist: ["Happy - Pharrell", ...]              │  │
│  │    },                                                 │  │
│  │    activities: [                                      │  │
│  │      "Call a friend",                                 │  │
│  │      "Dance to music",                                │  │
│  │      "Share good news",                               │  │
│  │      "Go for a walk",                                 │  │
│  │      "Plan something fun"                             │  │
│  │    ]                                                  │  │
│  │  }                                                    │  │
│  └──────────────────┬────────────────────────────────────┘  │
│                     │                                        │
│                     ▼                                        │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ Wellness & Music                              [✕]    │  │
│  ├───────────────────────────────────────────────────────┤  │
│  │ ┌───────────────────────────────────────────────────┐ │  │
│  │ │ Current Mood                                      │ │  │
│  │ │ 😊 Happy                    ◄─ Colored banner     │ │  │
│  │ └───────────────────────────────────────────────────┘ │  │
│  │                                                       │  │
│  │ ┌───────────────────────────────────────────────────┐ │  │
│  │ │ 💡 Wellness Tips                                  │ │  │
│  │ │ 5 personalized tips available                     │ │  │
│  │ │ [View All Tips →]  ◄─── Clickable button          │ │  │
│  │ └───────────────────────────────────────────────────┘ │  │
│  │                                                       │  │
│  │ ┌───────────────────────────────────────────────────┐ │  │
│  │ │ 🎼 Music Therapy                                  │ │  │
│  │ │ Uplifting Pop & Dance                             │ │  │
│  │ │ Energetic beats to match your mood                │ │  │
│  │ │ 🔇 Music not playing                              │ │  │
│  │ │ [▶️ Play Music]  ◄─── Clickable                   │ │  │
│  │ └───────────────────────────────────────────────────┘ │  │
│  │                                                       │  │
│  │ ┌───────────────────────────────────────────────────┐ │  │
│  │ │ 🌟 Try These Activities                           │ │  │
│  │ │ [1] Call a friend to share good news              │ │  │
│  │ │ [2] Dance to your favorite music                  │ │  │
│  │ │ [3] Share good news on social media               │ │  │
│  │ │ [4] Go for a celebratory walk                     │ │  │
│  │ │ [5] Plan something fun for the weekend            │ │  │
│  │ └───────────────────────────────────────────────────┘ │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────┬───────────────────────────────────────┘
                      │
               User clicks
            "View All Tips →"
                      │
                      ▼
┌─────────────────────────────────────────────────────────────┐
│      WELLNESSPANEL.TSX (Tips Modal Opens)                   │
│  setShowTipsModal(true)                                     │
│  ┌───────────────────────────────────────────────────────┐  │
│  │ POPUP MODAL (Center of screen)                       │  │
│  │ ┌─────────────────────────────────────────────────┐   │  │
│  │ │ 💡 Wellness Tips                          [✕]   │   │  │
│  │ ├─────────────────────────────────────────────────┤   │  │
│  │ │ ┌─────────────────────────────────────────────┐ │   │  │
│  │ │ │ 😊 Happy        ◄─ Colored (#FFD700)       │ │   │  │
│  │ │ └─────────────────────────────────────────────┘ │   │  │
│  │ │                                                 │   │  │
│  │ │ Here are 5 personalized tips for you:          │   │  │
│  │ │                                                 │   │  │
│  │ │ ┌─────────────────────────────────────────────┐ │   │  │
│  │ │ │ [1] Share your positivity with others!      │ │   │  │
│  │ │ └─────────────────────────────────────────────┘ │   │  │
│  │ │ ┌─────────────────────────────────────────────┐ │   │  │
│  │ │ │ [2] Document this happy moment in journal   │ │   │  │
│  │ │ └─────────────────────────────────────────────┘ │   │  │
│  │ │ ┌─────────────────────────────────────────────┐ │   │  │
│  │ │ │ [3] Call someone you love to share joy      │ │   │  │
│  │ │ └─────────────────────────────────────────────┘ │   │  │
│  │ │ ┌─────────────────────────────────────────────┐ │   │  │
│  │ │ │ [4] Try a new activity while energized      │ │   │  │
│  │ │ └─────────────────────────────────────────────┘ │   │  │
│  │ │ ┌─────────────────────────────────────────────┐ │   │  │
│  │ │ │ [5] Express gratitude for this feeling      │ │   │  │
│  │ │ └─────────────────────────────────────────────┘ │   │  │
│  │ │                                                 │   │  │
│  │ │ (Scrollable if needed)                          │   │  │
│  │ └─────────────────────────────────────────────────┘   │  │
│  └───────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────┐
│             MUSIC PLAYBACK FLOW                             │
│                                                             │
│  User clicks "Play Music" in WellnessPanel                 │
│            ↓                                                │
│  WellnessPanel calls: onPlayMusic()                        │
│            ↓                                                │
│  App.tsx: handlePlayMusic() {                              │
│    if (isPlaying) {                                        │
│      stopMusic()                                           │
│      setIsPlayingMusic(false)                              │
│    } else {                                                │
│      playMoodMusic(currentMood)  ◄─ Calls service          │
│      setIsPlayingMusic(true)                               │
│    }                                                       │
│  }                                                         │
│            ↓                                                │
│  ┌───────────────────────────────────────────────────────┐ │
│  │   SERVICES/MUSICSERVICE.TS                            │ │
│  │                                                       │ │
│  │   playMoodMusic("Happy") {                            │ │
│  │     console.log("Playing music for: Happy")           │ │
│  │     console.log("Playlist: Uplifting Pop & Dance")    │ │
│  │     // In production: Start real playback             │ │
│  │     return true                                       │ │
│  │   }                                                   │ │
│  └───────────────────────────────────────────────────────┘ │
│            ↓                                                │
│  WellnessPanel receives isPlaying={true}                   │
│            ↓                                                │
│  UI Updates:                                               │
│  - Button text: "Pause Music"                              │
│  - Music status: "♫ Now Playing..."                        │
│  - Wave animation starts                                   │
│  - Pulse effect on icon                                    │
└─────────────────────────────────────────────────────────────┘
```

## 🎨 State Flow Diagram

```
┌─────────────────────────────────────────────────────┐
│                  APP STATE                          │
├─────────────────────────────────────────────────────┤
│ currentScreen: 'dashboard' | 'camera'               │
│ showWellness: boolean                               │
│ currentMood: string                                 │
│ isPlayingMusic: boolean                             │
└──────────────┬──────────────────────────────────────┘
               │
               ├─► Start Detection
               │   currentScreen = 'camera'
               │
               ├─► Mood Detected
               │   currentMood = "Happy"
               │
               ├─► Open Wellness
               │   showWellness = true
               │
               ├─► Play Music
               │   isPlayingMusic = true
               │
               ├─► Back to Dashboard
               │   currentScreen = 'dashboard'
               │   showWellness = false
               │   isPlayingMusic = false
               │
               └─► Close Modal
                   showWellness = false
```

## 📊 Data Flow

```
User Expression
     ↓
Camera Frame
     ↓
ML Kit Detection
     ↓
Facial Features (smile, eyes)
     ↓
Mood Algorithm
     ↓
Mood String ("Happy")
     ↓
wellnessData.ts Query
     ↓
Wellness Object {tips, music, activities}
     ↓
UI Display
```

## 🔄 Component Hierarchy

```
App.tsx
├── DashboardScreen.tsx
│   └── Feature Cards
│
├── CameraView.tsx
│   ├── Camera Component
│   ├── useMoodDetection Hook
│   │   ├── ML Kit Face Detection
│   │   └── moodMapping.analyzeExpression()
│   └── Mood Display Overlay
│
└── Modal (showWellness)
    ├── AllWellnessTips.tsx (if dashboard)
    │   └── wellnessData (all moods)
    │
    └── WellnessPanel.tsx (if camera)
        ├── wellnessData (current mood)
        ├── Music Controls
        │   └── musicService
        └── Tips Modal
            └── Popup with all tips
```

---

**This diagram represents the complete workflow from app launch to wellness features!**
