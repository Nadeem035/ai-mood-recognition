// Music service for mood-based audio
// Uses react-native-sound if available; gracefully falls back to remote sample audio

export interface MoodSound {
  mood: string;
  soundFile: string;
  frequency: number; // Hz for tone generation
  description: string;
}

export const moodSounds: Record<string, MoodSound> = {
  'Very Happy': {
    mood: 'Very Happy',
    soundFile: 'upbeat.mp3',
    frequency: 528, // Love frequency
    description: 'Energetic and uplifting tones',
  },
  'Happy': {
    mood: 'Happy',
    soundFile: 'happy.mp3',
    frequency: 432, // Natural harmony
    description: 'Cheerful and positive melodies',
  },
  'Content': {
    mood: 'Content',
    soundFile: 'calm.mp3',
    frequency: 396, // Liberation from fear
    description: 'Peaceful and serene sounds',
  },
  'Neutral': {
    mood: 'Neutral',
    soundFile: 'ambient.mp3',
    frequency: 440, // Standard tuning
    description: 'Balanced ambient sounds',
  },
  'Sad': {
    mood: 'Sad',
    soundFile: 'soothing.mp3',
    frequency: 417, // Facilitating change
    description: 'Gentle and comforting tones',
  },
  'Unhappy': {
    mood: 'Unhappy',
    soundFile: 'uplifting.mp3',
    frequency: 639, // Harmonizing relationships
    description: 'Hopeful and encouraging music',
  },
  'Tired': {
    mood: 'Tired',
    soundFile: 'relaxing.mp3',
    frequency: 174, // Pain relief
    description: 'Deep relaxation sounds',
  },
};

export const getMoodSound = (mood: string): MoodSound => {
  const moodKey = Object.keys(moodSounds).find(key => mood.includes(key));
  
  if (moodKey && moodSounds[moodKey]) {
    return moodSounds[moodKey];
  }
  
  return moodSounds['Neutral'];
};

let currentPlayer: any = null;

// Lazy import to avoid hard crash if the dependency isn't installed
let Sound: any = null;
try {
  // eslint-disable-next-line @typescript-eslint/no-var-requires
  Sound = require('react-native-sound');
  // Enable playback even in silent mode where supported
  try { Sound.setCategory('Playback', true); } catch { Sound.setCategory('Playback'); }
} catch (e) {
  Sound = null;
}

const remoteFallbackByMood: Record<string, string> = {
  'Very Happy': 'https://samplelib.com/lib/preview/mp3/sample-3s.mp3',
  'Happy': 'https://samplelib.com/lib/preview/mp3/sample-6s.mp3',
  'Content': 'https://samplelib.com/lib/preview/mp3/sample-9s.mp3',
  'Neutral': 'https://samplelib.com/lib/preview/mp3/sample-12s.mp3',
  'Sad': 'https://samplelib.com/lib/preview/mp3/sample-15s.mp3',
  'Unhappy': 'https://samplelib.com/lib/preview/mp3/sample-6s.mp3',
  'Tired': 'https://samplelib.com/lib/preview/mp3/sample-12s.mp3',
};

export const playMoodMusic = (mood: string): void => {
  const sound = getMoodSound(mood);

  // Stop previous
  if (currentPlayer) {
    try { currentPlayer.stop(() => currentPlayer.release()); } catch {}
    currentPlayer = null;
  }

  // If react-native-sound is not available, just log
  if (!Sound) {
    console.warn('react-native-sound not installed. Playing fallback (no audio).');
    return;
  }

  // Try bundled asset first
  const tryLoadBundled = () => new Promise<void>((resolve, reject) => {
    try {
      const player = new Sound(sound.soundFile, Sound.MAIN_BUNDLE, (error: any) => {
        if (error) {
          reject(error);
          return;
        }
        currentPlayer = player;
        player.setVolume(1.0);
        player.play((success: boolean) => {
          if (!success) {
            try { player.reset(); } catch {}
          }
        });
        resolve();
      });
    } catch (err) {
      reject(err);
    }
  });

  const tryLoadRemote = () => new Promise<void>((resolve, reject) => {
    const remoteUrl = remoteFallbackByMood[sound.mood] || remoteFallbackByMood['Neutral'];
    try {
      const player = new Sound(remoteUrl, undefined, (error: any) => {
        if (error) {
          reject(error);
          return;
        }
        currentPlayer = player;
        player.setVolume(1.0);
        player.play((success: boolean) => {
          if (!success) {
            try { player.reset(); } catch {}
          }
        });
        resolve();
      });
    } catch (err) {
      reject(err);
    }
  });

  tryLoadBundled().catch(() => {
    tryLoadRemote().catch(() => {
      console.warn('Failed to load audio. Ensure assets exist or install react-native-sound.');
    });
  });
};

export const stopMusic = (): void => {
  if (currentPlayer) {
    try {
      currentPlayer.stop(() => currentPlayer.release());
    } catch {}
    currentPlayer = null;
  }
};
