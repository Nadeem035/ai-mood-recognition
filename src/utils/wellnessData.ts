export interface WellnessTip {
  mood: string;
  tips: string[];
  music: {
    name: string;
    type: string;
    description: string;
  };
  color: string;
  activities: string[];
}

export const wellnessData: Record<string, WellnessTip> = {
  'Very Happy': {
    mood: 'Very Happy',
    tips: [
      '🎉 Share your joy with others!',
      '💪 Channel this energy into creative projects',
      '📝 Journal about what made you happy',
      '🎨 Express yourself through art or music',
    ],
    music: {
      name: 'Upbeat & Energetic',
      type: 'energetic',
      description: 'Uplifting melodies to maintain your high spirits',
    },
    color: '#FFD700',
    activities: ['Dance', 'Exercise', 'Socialize', 'Create'],
  },
  'Happy': {
    mood: 'Happy',
    tips: [
      '😊 Practice gratitude for this moment',
      '🌟 Spread positivity to those around you',
      '🎵 Listen to your favorite music',
      '🌸 Take time to enjoy nature',
    ],
    music: {
      name: 'Cheerful & Positive',
      type: 'happy',
      description: 'Feel-good tunes to enhance your mood',
    },
    color: '#FFB347',
    activities: ['Walk', 'Call a friend', 'Read', 'Cook'],
  },
  'Content': {
    mood: 'Content',
    tips: [
      '🧘 Maintain this peaceful state with meditation',
      '☕ Enjoy a calming beverage',
      '📖 Read something inspiring',
      '🌅 Appreciate the present moment',
    ],
    music: {
      name: 'Calm & Peaceful',
      type: 'calm',
      description: 'Gentle sounds to maintain tranquility',
    },
    color: '#87CEEB',
    activities: ['Meditate', 'Reflect', 'Light reading', 'Tea time'],
  },
  'Neutral': {
    mood: 'Neutral',
    tips: [
      '🎯 Great time to set goals and plan',
      '🧩 Try a new hobby or activity',
      '💭 Reflect on your thoughts and feelings',
      '🚶 Take a mindful walk',
    ],
    music: {
      name: 'Ambient & Balanced',
      type: 'ambient',
      description: 'Balanced sounds for a centered mind',
    },
    color: '#B0C4DE',
    activities: ['Plan', 'Organize', 'Learn', 'Explore'],
  },
  'Sad': {
    mood: 'Sad',
    tips: [
      '💙 It\'s okay to feel sad - emotions are valid',
      '🤗 Reach out to someone you trust',
      '🎬 Watch something uplifting',
      '🌤️ Get some fresh air and sunlight',
    ],
    music: {
      name: 'Soothing & Comforting',
      type: 'soothing',
      description: 'Gentle music to ease your heart',
    },
    color: '#ADD8E6',
    activities: ['Talk to someone', 'Journal', 'Self-care', 'Rest'],
  },
  'Unhappy': {
    mood: 'Unhappy',
    tips: [
      '🌈 This feeling is temporary',
      '📞 Connect with a friend or counselor',
      '🏃 Physical activity can help improve mood',
      '🧘 Try breathing exercises or meditation',
    ],
    music: {
      name: 'Uplifting & Hope',
      type: 'uplifting',
      description: 'Encouraging melodies to lift your spirits',
    },
    color: '#9DB4C0',
    activities: ['Exercise', 'Talk therapy', 'Creative outlet', 'Nature walk'],
  },
  'Tired': {
    mood: 'Tired',
    tips: [
      '😴 Prioritize rest and sleep',
      '💧 Stay hydrated',
      '🥗 Eat nourishing foods',
      '⏰ Take short breaks to recharge',
    ],
    music: {
      name: 'Relaxing & Restful',
      type: 'relaxing',
      description: 'Calming sounds for deep relaxation',
    },
    color: '#C8B8DB',
    activities: ['Nap', 'Stretch', 'Slow yoga', 'Early bedtime'],
  },
};

export const getWellnessTip = (mood: string): WellnessTip => {
  // Extract the mood keyword
  const moodKey = Object.keys(wellnessData).find(key => mood.includes(key));
  
  if (moodKey && wellnessData[moodKey]) {
    return wellnessData[moodKey];
  }
  
  // Default wellness tip
  return {
    mood: 'Neutral',
    tips: [
      '🌟 Take a moment to check in with yourself',
      '💭 Practice mindfulness',
      '🌱 Focus on personal growth',
      '🎯 Set small, achievable goals',
    ],
    music: {
      name: 'Ambient Background',
      type: 'ambient',
      description: 'Neutral soundscape for focus',
    },
    color: '#B0C4DE',
    activities: ['Breathe', 'Reflect', 'Plan', 'Relax'],
  };
};
