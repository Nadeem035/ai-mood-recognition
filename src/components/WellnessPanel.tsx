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
  const [showTipsModal, setShowTipsModal] = useState(false);
  const fadeAnim = useRef(new Animated.Value(1)).current;
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const waveAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const tip = getWellnessTip(mood);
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
    <>
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* Debug Info - Remove after testing */}

        {/* Current Mood Display */}
        <View style={[styles.moodBanner, { backgroundColor: wellnessTip.color }]}>
          <Text style={styles.moodBannerLabel}>Current Mood</Text>
          <View style={styles.moodDisplay}>
            <Text style={styles.moodEmoji}>{getMoodEmoji()}</Text>
            <Text style={styles.moodText}>{wellnessTip.mood}</Text>
          </View>
        </View>

        {/* Quick Tip Preview */}
        <View style={styles.tipPreviewCard}>
          <View style={styles.cardHeader}>
            <Text style={styles.cardIcon}>💡</Text>
            <Text style={styles.cardTitle}>Wellness Tips</Text>
          </View>
          <Text style={styles.tipPreviewText}>
            {wellnessTip.tips.length} personalized tips available
          </Text>
          <TouchableOpacity 
            style={styles.viewTipsButton}
            onPress={() => {
              console.log('View All Tips button pressed!');
              setShowTipsModal(true);
            }}
            activeOpacity={0.7}
          >
            <Text style={styles.viewTipsButtonText}>View All Tips →</Text>
          </TouchableOpacity>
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

      {/* Inline Tips Section (avoids nested modal rendering issues) */}
      {showTipsModal && (
        <View style={styles.inlineTipsCard}>
          <View style={styles.inlineHeader}>
            <Text style={styles.inlineTitle}>💡 Wellness Tips</Text>
            <TouchableOpacity
              onPress={() => setShowTipsModal(false)}
              style={styles.inlineClose}
            >
              <Text style={styles.inlineCloseText}>✕</Text>
            </TouchableOpacity>
          </View>

          <View style={[styles.inlineMoodBanner, { backgroundColor: wellnessTip.color }]}>
            <Text style={styles.tipsModalMoodEmoji}>{getMoodEmoji()}</Text>
            <Text style={styles.tipsModalMoodText}>{wellnessTip.mood}</Text>
          </View>

          <Text style={styles.tipsModalSubtitle}>
            {wellnessTip.tips.length} personalized tips for you:
          </Text>

          {wellnessTip.tips.map((tip, index) => (
            <View key={index} style={styles.tipModalItem}>
              <View style={styles.tipModalNumber}>
                <Text style={styles.tipModalNumberText}>{index + 1}</Text>
              </View>
              <Text style={styles.tipModalText}>{tip}</Text>
            </View>
          ))}
        </View>
      )}
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
  },
  // Debug Styles - Remove after testing
  debugBanner: {
    backgroundColor: '#FFF3CD',
    padding: 12,
    marginHorizontal: 16,
    marginTop: 8,
    marginBottom: 8,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#FFD700',
  },
  debugText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#856404',
    textAlign: 'center',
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
  // Tip Preview Card
  tipPreviewCard: {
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
  tipPreviewText: {
    fontSize: 15,
    color: '#666',
    marginBottom: 12,
  },
  viewTipsButton: {
    backgroundColor: '#4CAF50',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  viewTipsButtonText: {
    color: '#fff',
    fontSize: 15,
    fontWeight: 'bold',
  },
  // Tips Modal Styles
  tipsModalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  inlineTipsCard: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 20,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 5,
  },
  inlineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  inlineTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  inlineClose: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inlineCloseText: {
    fontSize: 18,
    color: '#666',
    fontWeight: 'bold',
  },
  inlineMoodBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 16,
    borderRadius: 14,
    gap: 12,
    marginBottom: 12,
  },
  tipsModalContent: {
    backgroundColor: '#fff',
    borderRadius: 25,
    width: width - 40,
    maxHeight: '85%',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 15,
  },
  tipsModalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    backgroundColor: '#fff',
  },
  tipsModalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  tipsModalClose: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipsModalCloseText: {
    fontSize: 20,
    color: '#666',
    fontWeight: 'bold',
  },
  tipsModalScroll: {
    flex: 1,
  },
  tipsModalScrollContent: {
    paddingBottom: 20,
  },
  tipsModalMoodBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    margin: 16,
    marginTop: 8,
    borderRadius: 16,
    gap: 12,
  },
  tipsModalMoodEmoji: {
    fontSize: 40,
  },
  tipsModalMoodText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
  },
  tipsModalSubtitle: {
    fontSize: 17,
    color: '#333',
    fontWeight: '600',
    marginHorizontal: 20,
    marginBottom: 16,
    textAlign: 'center',
    backgroundColor: '#f0f0f0',
    padding: 12,
    borderRadius: 8,
  },
  tipModalItem: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    marginHorizontal: 16,
    marginBottom: 12,
    borderRadius: 16,
    padding: 18,
    gap: 14,
    alignItems: 'flex-start',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  tipModalNumber: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#4CAF50',
    justifyContent: 'center',
    alignItems: 'center',
  },
  tipModalNumberText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  tipModalText: {
    flex: 1,
    fontSize: 16,
    color: '#333',
    lineHeight: 24,
    fontWeight: '500',
  },
  tipsModalBottom: {
    height: 30,
  },
});
