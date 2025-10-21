import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  Dimensions,
} from 'react-native';
import { getWellnessTip, WellnessTip } from '../utils/wellnessData';

const { width } = Dimensions.get('window');

interface WellnessPanelProps {
  mood: string;
  onPlayMusic: () => void;
  isPlaying: boolean;
}

export const WellnessPanel: React.FC<WellnessPanelProps> = ({
  mood,
  onPlayMusic,
  isPlaying,
}) => {
  const [wellnessTip, setWellnessTip] = useState<WellnessTip>(getWellnessTip(mood));
  const [currentTipIndex, setCurrentTipIndex] = useState(0);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const waveAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const tip = getWellnessTip(mood);
    console.log('🎭 WellnessPanel - Mood:', mood);
    console.log('💡 WellnessPanel - Tip:', tip);
    setWellnessTip(tip);
    setCurrentTipIndex(0);
  }, [mood]);

  // Music playing animation
  useEffect(() => {
    if (isPlaying) {
      // Pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.1,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ])
      ).start();

      // Wave animation
      Animated.loop(
        Animated.timing(waveAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        })
      ).start();
    } else {
      pulseAnim.setValue(1);
      waveAnim.setValue(0);
    }
  }, [isPlaying]);

  useEffect(() => {
    // Rotate tips every 6 seconds
    const interval = setInterval(() => {
      Animated.sequence([
        Animated.timing(fadeAnim, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();

      setCurrentTipIndex(prev => (prev + 1) % wellnessTip.tips.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [wellnessTip.tips.length]);

  const getMoodEmoji = () => {
    if (mood.includes('Very Happy')) return '😄';
    if (mood.includes('Happy')) return '😊';
    if (mood.includes('Content') || mood.includes('Calm')) return '🙂';
    if (mood.includes('Sad')) return '😕';
    if (mood.includes('Unhappy')) return '😔';
    if (mood.includes('Tired')) return '😴';
    return '😐';
  };

  // Safety check
  if (!wellnessTip || !wellnessTip.tips || wellnessTip.tips.length === 0) {
    return (
      <View style={styles.container}>
        <View style={styles.errorContainer}>
          <Text style={styles.errorText}>Loading wellness tips...</Text>
          <Text style={styles.errorSubtext}>Mood: {mood}</Text>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Current Mood Display */}
      <View style={[styles.moodBanner, { backgroundColor: wellnessTip.color }]}>
        <Text style={styles.moodBannerLabel}>Current Mood</Text>
        <View style={styles.moodDisplay}>
          <Text style={styles.moodEmoji}>{getMoodEmoji()}</Text>
          <Text style={styles.moodText}>{wellnessTip.mood}</Text>
        </View>
      </View>

      {/* Wellness Tips Card */}
      <View style={styles.tipCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardIcon}>💡</Text>
          <Text style={styles.cardTitle}>Wellness Tips for You</Text>
        </View>
        <Animated.View style={[styles.tipContent, { opacity: fadeAnim }]}>
          <Text style={styles.tipText}>
            {wellnessTip.tips[currentTipIndex]}
          </Text>
        </Animated.View>
        <View style={styles.tipProgress}>
          <View style={styles.tipDots}>
            {wellnessTip.tips.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index === currentTipIndex && styles.activeDot,
                ]}
              />
            ))}
          </View>
          <Text style={styles.tipCounter}>
            {currentTipIndex + 1} of {wellnessTip.tips.length}
          </Text>
        </View>
      </View>

      {/* Music Therapy Card */}
      <View style={styles.musicCard}>
        <View style={styles.cardHeader}>
          <Animated.Text style={[styles.cardIcon, { transform: [{ scale: pulseAnim }] }]}>
            {isPlaying ? '🎵' : '🎼'}
          </Animated.Text>
          <Text style={styles.cardTitle}>Music Therapy</Text>
        </View>
        
        <View style={styles.musicInfo}>
          <Text style={styles.musicTitle}>{wellnessTip.music.name}</Text>
          <Text style={styles.musicDescription}>
            {wellnessTip.music.description}
          </Text>
        </View>

        {/* Music Status */}
        {isPlaying ? (
          <View style={styles.musicStatusContainer}>
            <View style={styles.waveContainer}>
              <Animated.View 
                style={[
                  styles.wave,
                  {
                    opacity: waveAnim.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0.3, 1, 0.3],
                    }),
                  },
                ]}
              />
              <Animated.View 
                style={[
                  styles.wave,
                  styles.wave2,
                  {
                    opacity: waveAnim.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [1, 0.3, 1],
                    }),
                  },
                ]}
              />
              <Animated.View 
                style={[
                  styles.wave,
                  styles.wave3,
                  {
                    opacity: waveAnim.interpolate({
                      inputRange: [0, 0.5, 1],
                      outputRange: [0.3, 1, 0.3],
                    }),
                  },
                ]}
              />
            </View>
            <Text style={styles.musicStatus}>♫ Now Playing...</Text>
          </View>
        ) : (
          <View style={styles.musicStatusContainer}>
            <Text style={styles.musicStatusInactive}>
              🔇 Music not playing
            </Text>
          </View>
        )}

        <TouchableOpacity
          style={[styles.playButton, isPlaying && styles.playingButton]}
          onPress={onPlayMusic}
          activeOpacity={0.7}
        >
          <Text style={styles.playButtonIcon}>
            {isPlaying ? '⏸️' : '▶️'}
          </Text>
          <Text style={styles.playButtonText}>
            {isPlaying ? 'Pause Music' : 'Play Music'}
          </Text>
        </TouchableOpacity>

        <Text style={styles.musicNote}>
          Note: Music playback is simulated. Connect audio library for real playback.
        </Text>
      </View>

      {/* Suggested Activities */}
      <View style={styles.activitiesCard}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardIcon}>🌟</Text>
          <Text style={styles.cardTitle}>Try These Activities</Text>
        </View>
        <View style={styles.activitiesContainer}>
          {wellnessTip.activities.map((activity, index) => (
            <View key={index} style={styles.activityChip}>
              <Text style={styles.activityNumber}>{index + 1}</Text>
              <Text style={styles.activityText}>{activity}</Text>
            </View>
          ))}
        </View>
      </View>

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  // Mood Banner
  moodBanner: {
    padding: 20,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 16,
    borderRadius: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  moodBannerLabel: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontWeight: '600',
    marginBottom: 8,
  },
  moodDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  moodEmoji: {
    fontSize: 40,
  },
  moodText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  // Card Styles
  tipCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  musicCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  activitiesCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
    gap: 12,
  },
  cardIcon: {
    fontSize: 28,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  // Wellness Tip Styles
  tipContent: {
    minHeight: 70,
    justifyContent: 'center',
  },
  tipText: {
    fontSize: 16,
    color: '#555',
    lineHeight: 24,
  },
  tipProgress: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#f0f0f0',
  },
  tipDots: {
    flexDirection: 'row',
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ddd',
  },
  activeDot: {
    backgroundColor: '#4CAF50',
    width: 24,
  },
  tipCounter: {
    fontSize: 12,
    color: '#999',
    fontWeight: '600',
  },
  // Music Styles
  musicInfo: {
    marginBottom: 16,
  },
  musicTitle: {
    fontSize: 17,
    fontWeight: '700',
    color: '#333',
    marginBottom: 6,
  },
  musicDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  musicStatusContainer: {
    backgroundColor: '#f8f8f8',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: 'center',
  },
  waveContainer: {
    flexDirection: 'row',
    gap: 4,
    marginBottom: 8,
  },
  wave: {
    width: 4,
    height: 24,
    backgroundColor: '#4CAF50',
    borderRadius: 2,
  },
  wave2: {
    height: 32,
  },
  wave3: {
    height: 20,
  },
  musicStatus: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '600',
  },
  musicStatusInactive: {
    fontSize: 14,
    color: '#999',
    fontWeight: '600',
  },
  playButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: '#4CAF50',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  playingButton: {
    backgroundColor: '#FF9800',
  },
  playButtonIcon: {
    fontSize: 20,
  },
  playButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  musicNote: {
    fontSize: 11,
    color: '#999',
    fontStyle: 'italic',
    marginTop: 8,
    textAlign: 'center',
  },
  // Activities Styles
  activitiesContainer: {
    gap: 12,
  },
  activityChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    borderRadius: 14,
    paddingVertical: 14,
    paddingHorizontal: 16,
    gap: 12,
  },
  activityNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#4CAF50',
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 28,
  },
  activityText: {
    flex: 1,
    color: '#2E7D32',
    fontSize: 15,
    fontWeight: '600',
  },
  bottomSpacing: {
    height: 20,
  },
  errorContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 40,
  },
  errorText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  errorSubtext: {
    fontSize: 14,
    color: '#666',
  },
});
