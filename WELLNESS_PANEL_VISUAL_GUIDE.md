# 🎨 Wellness Panel Visual Guide

## 📱 Complete UI Layout

```
┌─────────────────────────────────────┐
│                                     │
│  ┌───────────────────────────────┐  │
│  │     Current Mood              │  │
│  │     ┌──────┐                  │  │  ← Mood Banner
│  │     │ 😊 │  Happy             │  │    (Color-coded)
│  │     └──────┘                  │  │
│  └───────────────────────────────┘  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │ 💡 Wellness Tips for You      │  │
│  │                               │  │
│  │ 😊 Practice gratitude for     │  │  ← Tip Card
│  │    this moment                │  │    (Auto-rotating)
│  │                               │  │
│  │ ● ━━━ ● ● ●     1 of 4        │  │  ← Progress
│  └───────────────────────────────┘  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │ 🎵 Music Therapy              │  │
│  │                               │  │
│  │ Cheerful & Positive           │  │  ← Music Card
│  │ Feel-good tunes to enhance    │  │
│  │                               │  │
│  │ ┌─────────────────────────┐   │  │
│  │ │  ▌ ▌ ▌                  │   │  │  ← Wave Animation
│  │ │  ♫ Now Playing...       │   │  │    (When playing)
│  │ └─────────────────────────┘   │  │
│  │                               │  │
│  │ ┌─────────────────────────┐   │  │
│  │ │   ⏸️  Pause Music        │   │  │  ← Play/Pause
│  │ └─────────────────────────┘   │  │    Button
│  │                               │  │
│  │ Note: Music playback is       │  │
│  │ simulated                     │  │
│  └───────────────────────────────┘  │
│                                     │
│  ┌───────────────────────────────┐  │
│  │ 🌟 Try These Activities       │  │
│  │                               │  │
│  │ ┌─────────────────────────┐   │  │  ← Activity Chips
│  │ │ ① Walk                  │   │  │    (Numbered)
│  │ └─────────────────────────┘   │  │
│  │ ┌─────────────────────────┐   │  │
│  │ │ ② Call a friend         │   │  │
│  │ └─────────────────────────┘   │  │
│  │ ┌─────────────────────────┐   │  │
│  │ │ ③ Read                  │   │  │
│  │ └─────────────────────────┘   │  │
│  │ ┌─────────────────────────┐   │  │
│  │ │ ④ Cook                  │   │  │
│  │ └─────────────────────────┘   │  │
│  └───────────────────────────────┘  │
│                                     │
└─────────────────────────────────────┘
```

---

## 🎨 Color Scheme by Mood

### Very Happy 😄
```
Banner: #FFD700 (Gold)
Activities: Green (#E8F5E9 bg, #2E7D32 text)
Button: #4CAF50
```

### Happy 😊
```
Banner: #FFB347 (Orange)
Activities: Green (#E8F5E9 bg, #2E7D32 text)
Button: #4CAF50
```

### Content 🙂
```
Banner: #87CEEB (Sky Blue)
Activities: Green (#E8F5E9 bg, #2E7D32 text)
Button: #4CAF50
```

### Neutral 😐
```
Banner: #B0C4DE (Steel Blue)
Activities: Green (#E8F5E9 bg, #2E7D32 text)
Button: #4CAF50
```

### Sad 😕
```
Banner: #ADD8E6 (Light Blue)
Activities: Green (#E8F5E9 bg, #2E7D32 text)
Button: #4CAF50
```

### Unhappy 😔
```
Banner: #9DB4C0 (Gray Blue)
Activities: Green (#E8F5E9 bg, #2E7D32 text)
Button: #4CAF50
```

### Tired 😴
```
Banner: #C8B8DB (Purple)
Activities: Green (#E8F5E9 bg, #2E7D32 text)
Button: #4CAF50
```

---

## ⚡ Animation States

### Music Playing ▶️
```
┌─────────────────────────────┐
│  🎵 (pulsing 1.0 ↔ 1.1)    │  ← Icon pulse
│                             │
│  ▌ ▌ ▌  (wave animation)    │  ← Wave bars
│  ♫ Now Playing...          │  ← Green text
│                             │
│ ┌─────────────────────────┐ │
│ │ ⏸️  Pause Music (Orange)│ │  ← Button changes
│ └─────────────────────────┘ │
└─────────────────────────────┘
```

### Music Paused ⏸️
```
┌─────────────────────────────┐
│  🎼 (static)                │  ← Static icon
│                             │
│  🔇 Music not playing       │  ← Gray text
│                             │
│ ┌─────────────────────────┐ │
│ │ ▶️  Play Music (Green)  │ │  ← Button changes
│ └─────────────────────────┘ │
└─────────────────────────────┘
```

### Tip Rotation (Every 6s)
```
Frame 1: Tip 1 (Opacity: 1.0)
    ↓ 300ms fade out
Frame 2: (Opacity: 0.0)
    ↓ Switch content
Frame 3: Tip 2 (Opacity: 0.0)
    ↓ 300ms fade in
Frame 4: Tip 2 (Opacity: 1.0)
    ↓ Wait 6000ms
Frame 5: Repeat...
```

---

## 📏 Spacing & Sizing

### Cards
- **Border Radius**: 20px
- **Padding**: 20px
- **Margin Horizontal**: 16px
- **Margin Bottom**: 16px
- **Shadow**: Elevation 5-6

### Typography
- **Mood Text**: 24px, Bold, White
- **Card Title**: 18px, Bold, #333
- **Tip Text**: 16px, Regular, #555
- **Music Title**: 17px, Bold, #333
- **Activity Text**: 15px, Semi-bold, #2E7D32

### Icons
- **Card Icons**: 28px
- **Mood Emoji**: 40px
- **Play Button Icon**: 20px

### Buttons
- **Play Button**: 16px padding, 14px border radius
- **Activity Chip**: 14px vertical, 16px horizontal padding

---

## 🎯 Interactive Elements

### 1. Play/Pause Button
```
Default State:
  ▶️ Play Music
  Background: #4CAF50 (Green)
  
Playing State:
  ⏸️ Pause Music
  Background: #FF9800 (Orange)
  
Hover/Press:
  Opacity: 0.7
```

### 2. Tip Rotation
```
Auto-rotates every 6 seconds
Progress dots show position
Smooth fade transitions
Resets on mood change
```

### 3. Activity Chips
```
Static (non-interactive currently)
Could be made tappable for:
  - Mark as completed
  - Get more details
  - Start timer
```

---

## 📊 Content Mapping

### Mood → Content Flow
```
Detected Mood (from face detection)
    ↓
getWellnessTip(mood)
    ↓
WellnessTip Object
    ├─ mood: string
    ├─ tips: string[] (4-5 items)
    ├─ music: { name, type, description }
    ├─ color: string (hex)
    └─ activities: string[] (4 items)
    ↓
Render in UI with animations
```

---

## 🔄 State Management

### Component State
```typescript
const [wellnessTip, setWellnessTip] = useState<WellnessTip>()
  → Current wellness data

const [currentTipIndex, setCurrentTipIndex] = useState(0)
  → Which tip to display (0-3)

const fadeAnim = useRef(new Animated.Value(1))
  → Tip fade animation

const pulseAnim = useRef(new Animated.Value(1))
  → Music icon pulse

const waveAnim = useRef(new Animated.Value(0))
  → Wave bar animation
```

### Props
```typescript
mood: string
  → Current detected mood
  → Triggers wellness data update

onPlayMusic: () => void
  → Toggle music playback
  → Handled by parent component

isPlaying: boolean
  → Music playback state
  → Controls animations & button text
```

---

## 🎬 User Flow

### 1. Mood Detected
```
Face Detection
    ↓
Mood calculated
    ↓
WellnessPanel receives mood prop
    ↓
getWellnessTip(mood) called
    ↓
UI updates with new content
    ↓
Tip rotation starts from index 0
```

### 2. Playing Music
```
User taps "Play Music"
    ↓
onPlayMusic() callback fired
    ↓
Parent updates isPlaying = true
    ↓
Animations start (pulse + wave)
    ↓
Button changes to "Pause Music" (orange)
    ↓
Status shows "♫ Now Playing..."
```

### 3. Tip Rotation
```
Component mounts
    ↓
6-second timer starts
    ↓
Fade out current tip (300ms)
    ↓
Update currentTipIndex
    ↓
Fade in new tip (300ms)
    ↓
Wait 6 seconds
    ↓
Repeat
```

---

## ✨ Polish Details

### Shadows
```css
shadowColor: '#000'
shadowOffset: { width: 0, height: 3-4 }
shadowOpacity: 0.12-0.15
shadowRadius: 8
elevation: 5-6
```

### Rounded Corners
- **Cards**: 20px
- **Buttons**: 12-14px
- **Activity Chips**: 14px
- **Status Box**: 12px

### Color Palette
- **Green**: #4CAF50 (Primary action)
- **Orange**: #FF9800 (Playing state)
- **Light Green**: #E8F5E9 (Activity bg)
- **Dark Green**: #2E7D32 (Activity text)
- **Gray**: #999 (Inactive text)

---

## 🚀 Performance

✅ **Optimized Animations**
- useNativeDriver: true (GPU accelerated)
- Minimal re-renders
- Efficient interval management

✅ **Memory Management**
- Cleanup on unmount
- Stop animations when not playing
- Reset timers on mood change

✅ **Smooth Scrolling**
- ScrollView with showsVerticalScrollIndicator={false}
- Proper spacing at bottom
- No content clipping

---

**Ready for Production!** 🎉

All visual elements are implemented and working beautifully. The panel provides a complete wellness experience with mood-matched content, smooth animations, and clear feedback.

---

**Aura Balance by BIPS** 💚
