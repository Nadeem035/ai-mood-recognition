import React, { useEffect, useState, useRef } from 'react';
import { View, Text, StyleSheet, Dimensions, Animated } from 'react-native';
import { Camera, useCameraDevice, useCameraPermission } from 'react-native-vision-camera';
import { useMoodDetection } from '../hooks/useMoodDetection';

const { width, height } = Dimensions.get('window');

interface CameraViewProps {
  onMoodChange?: (mood: string) => void;
}

export const CameraView: React.FC<CameraViewProps> = ({ onMoodChange }) => {
  const device = useCameraDevice('front');
  const { hasPermission, requestPermission } = useCameraPermission();
  const [frameUri, setFrameUri] = useState<string | null>(null);
  const mood = useMoodDetection(frameUri);
  const cameraRef = useRef<Camera>(null);
  const pulseAnim = useRef(new Animated.Value(1)).current;

  // Notify parent component of mood changes
  useEffect(() => {
    if (onMoodChange && mood) {
      onMoodChange(mood);
    }
  }, [mood, onMoodChange]);

  useEffect(() => {
    if (!hasPermission) {
      requestPermission();
    }
  }, [hasPermission, requestPermission]);

  useEffect(() => {
    // Pulse animation for mood display
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.1,
          duration: 1000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  useEffect(() => {
    const interval = setInterval(async () => {
      if (cameraRef.current && hasPermission) {
        try {
          const photo = await cameraRef.current.takePhoto({
            flash: 'off',
          });
          
          // Try different path formats to ensure compatibility
          const photoPath = photo.path.startsWith('file://') 
            ? photo.path 
            : `file://${photo.path}`;
          
          console.log('📸 Photo captured:', photoPath);
          setFrameUri(photoPath);
        } catch (error) {
          console.error('❌ Photo capture failed:', error);
        }
      }
    }, 2000); // Capture every 2 seconds

    return () => clearInterval(interval);
  }, [hasPermission]);

  if (!device) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>📷 Loading Camera...</Text>
      </View>
    );
  }

  if (!hasPermission) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>🔒 Camera Permission Required</Text>
        <Text style={styles.subText}>Please grant camera access to continue</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Camera
        ref={cameraRef}
        style={StyleSheet.absoluteFill}
        device={device}
        isActive={true}
        photo={true}
      />
      
      {/* Gradient Overlay */}
      <View style={styles.gradientOverlay} />
      
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>✨ Aura Balance</Text>
        <Text style={styles.headerBrand}>by BIPS</Text>
        <Text style={styles.headerSubtitle}>AI-Powered Emotion Recognition</Text>
      </View>

      {/* Mood Display Card */}
      <Animated.View 
        style={[
          styles.moodCard,
          { transform: [{ scale: pulseAnim }] }
        ]}
      >
        <View style={styles.moodIconContainer}>
          <Text style={styles.moodIcon}>{getMoodEmoji(mood)}</Text>
        </View>
        <Text style={styles.moodLabel}>Current Mood</Text>
        <Text style={styles.moodText}>{getMoodText(mood)}</Text>
        <View style={styles.scanningIndicator}>
          <View style={styles.scanningDot} />
          <Text style={styles.scanningText}>Analyzing...</Text>
        </View>
      </Animated.View>

      {/* Face Frame Indicator */}
      <View style={styles.faceFrame}>
        <View style={[styles.frameCorner, styles.topLeft]} />
        <View style={[styles.frameCorner, styles.topRight]} />
        <View style={[styles.frameCorner, styles.bottomLeft]} />
        <View style={[styles.frameCorner, styles.bottomRight]} />
      </View>
    </View>
  );
};

const getMoodEmoji = (mood: string): string => {
  if (mood.includes('Very Happy') || mood.includes('�')) return '😄';
  if (mood.includes('Happy') || mood.includes('�😊')) return '😊';
  if (mood.includes('Content') || mood.includes('Calm') || mood.includes('🙂')) return '🙂';
  if (mood.includes('Sad') || mood.includes('😕')) return '😕';
  if (mood.includes('Unhappy') || mood.includes('�')) return '😔';
  if (mood.includes('Tired') || mood.includes('😴')) return '😴';
  if (mood.includes('Waiting') || mood.includes('Position')) return '�';
  if (mood.includes('No Face')) return '🤷‍♂️';
  if (mood.includes('Error')) return '⚠️';
  return '😐';
};

const getMoodText = (mood: string): string => {
  if (mood.includes('Very Happy')) return 'Very Happy';
  if (mood.includes('Happy')) return 'Happy';
  if (mood.includes('Content')) return 'Content';
  if (mood.includes('Calm')) return 'Calm';
  if (mood.includes('Neutral')) return 'Neutral';
  if (mood.includes('Sad')) return 'Sad';
  if (mood.includes('Unhappy')) return 'Unhappy';
  if (mood.includes('Tired')) return 'Tired';
  if (mood.includes('Waiting')) return 'Starting...';
  if (mood.includes('Position')) return 'Position Face';
  if (mood.includes('No Face')) return 'No Face Detected';
  if (mood.includes('Error')) return 'Detection Error';
  if (mood.includes('Detected')) return 'Face Detected';
  return mood.split(' ')[0] || 'Neutral';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  loadingText: {
    fontSize: 24,
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  subText: {
    fontSize: 14,
    color: '#aaa',
    marginTop: 8,
  },
  gradientOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  header: {
    position: 'absolute',
    top: 60,
    left: 0,
    right: 0,
    alignItems: 'center',
    zIndex: 10,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  headerBrand: {
    fontSize: 12,
    fontWeight: '600',
    color: '#ddd',
    letterSpacing: 1.5,
    textTransform: 'uppercase',
    marginTop: 2,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  headerSubtitle: {
    fontSize: 14,
    color: '#ddd',
    marginTop: 4,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  moodCard: {
    position: 'absolute',
    bottom: 80,
    alignSelf: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 30,
    padding: 30,
    alignItems: 'center',
    minWidth: 280,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 12,
  },
  moodIconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  moodIcon: {
    fontSize: 60,
  },
  moodLabel: {
    fontSize: 14,
    color: '#666',
    marginBottom: 8,
    textTransform: 'uppercase',
    letterSpacing: 2,
    fontWeight: '600',
  },
  moodText: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1a1a2e',
    marginBottom: 12,
  },
  scanningIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  scanningDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#4CAF50',
    marginRight: 8,
  },
  scanningText: {
    fontSize: 12,
    color: '#4CAF50',
    fontWeight: '600',
  },
  faceFrame: {
    position: 'absolute',
    top: height * 0.25,
    left: width * 0.15,
    width: width * 0.7,
    height: width * 0.9,
  },
  frameCorner: {
    position: 'absolute',
    width: 40,
    height: 40,
    borderColor: '#4CAF50',
    borderWidth: 3,
  },
  topLeft: {
    top: 0,
    left: 0,
    borderBottomWidth: 0,
    borderRightWidth: 0,
  },
  topRight: {
    top: 0,
    right: 0,
    borderBottomWidth: 0,
    borderLeftWidth: 0,
  },
  bottomLeft: {
    bottom: 0,
    left: 0,
    borderTopWidth: 0,
    borderRightWidth: 0,
  },
  bottomRight: {
    bottom: 0,
    right: 0,
    borderTopWidth: 0,
    borderLeftWidth: 0,
  },
});
