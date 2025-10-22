import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  ScrollView,
  Image,
} from 'react-native';

const { width, height } = Dimensions.get('window');

interface DashboardScreenProps {
  onStartDetection: () => void;
  onViewWellness?: () => void;
  onViewHistory?: () => void;
  onSettings?: () => void;
}

export const DashboardScreen: React.FC<DashboardScreenProps> = ({
  onStartDetection,
  onViewWellness,
  onViewHistory,
  onSettings,
}) => {
  const pulseAnim = React.useRef(new Animated.Value(1)).current;

  React.useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 2000,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 2000,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.gradient}>
        <ScrollView contentContainerStyle={styles.scrollContent}>
          {/* Header Section */}
          <View style={styles.header}>
            <Image
              source={require('../../assets/images/school-logo.png')}
              style={{ width: "100%", backgroundColor:"#fff", height: 60, marginBottom: 10 }}
              resizeMode="contain"
            />
            <Text style={styles.appTitle}>Aura Balance</Text>
            <Text style={styles.brandName}>by BIPS</Text>
            <Text style={styles.subtitle}>
              AI-Powered Emotional Wellness Companion
            </Text>
          </View>

          {/* Main Card */}
          <Animated.View
            style={[styles.mainCard, { transform: [{ scale: pulseAnim }] }]}
          >
            <View style={styles.iconContainer}>
              <Text style={styles.mainIcon}>🎭</Text>
            </View>
            <Text style={styles.mainTitle}>Discover Your Mood</Text>
            <Text style={styles.mainDescription}>
              Get instant emotional insights with AI face detection and receive
              personalized wellness tips
            </Text>
            <TouchableOpacity
              style={styles.startButton}
              onPress={onStartDetection}
              activeOpacity={0.8}
            >
              <Text style={styles.startButtonText}>📸 Start Detection</Text>
            </TouchableOpacity>

            {/* Secondary Button for Direct Wellness Access */}
            {onViewWellness && (
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={onViewWellness}
                activeOpacity={0.8}
              >
                <Text style={styles.secondaryButtonText}>💚 View Wellness Tips</Text>
              </TouchableOpacity>
            )}
          </Animated.View>

          {/* Features Grid */}
          <View style={styles.featuresGrid}>
            <View style={styles.featureCard}>
              <Text style={styles.featureIcon}>🎯</Text>
              <Text style={styles.featureTitle}>Real-Time</Text>
              <Text style={styles.featureText}>
                Instant mood detection in 2 seconds
              </Text>
            </View>

            <View style={styles.featureCard}>
              <Text style={styles.featureIcon}>💡</Text>
              <Text style={styles.featureTitle}>Wellness Tips</Text>
              <Text style={styles.featureText}>
                Personalized advice for your mood
              </Text>
            </View>

            <View style={styles.featureCard}>
              <Text style={styles.featureIcon}>🎵</Text>
              <Text style={styles.featureTitle}>Music Therapy</Text>
              <Text style={styles.featureText}>
                Healing frequencies for balance
              </Text>
            </View>

            <View style={styles.featureCard}>
              <Text style={styles.featureIcon}>🌈</Text>
              <Text style={styles.featureTitle}>Activities</Text>
              <Text style={styles.featureText}>
                Mood-specific suggestions
              </Text>
            </View>
          </View>

          {/* Mood Types Section */}
          <View style={styles.moodsSection}>
            <Text style={styles.sectionTitle}>🎭 Detectable Moods</Text>
            <View style={styles.moodsContainer}>
              <View style={styles.moodChip}>
                <Text style={styles.moodEmoji}>😄</Text>
                <Text style={styles.moodName}>Very Happy</Text>
              </View>
              <View style={styles.moodChip}>
                <Text style={styles.moodEmoji}>😊</Text>
                <Text style={styles.moodName}>Happy</Text>
              </View>
              <View style={styles.moodChip}>
                <Text style={styles.moodEmoji}>🙂</Text>
                <Text style={styles.moodName}>Content</Text>
              </View>
              <View style={styles.moodChip}>
                <Text style={styles.moodEmoji}>😐</Text>
                <Text style={styles.moodName}>Neutral</Text>
              </View>
              <View style={styles.moodChip}>
                <Text style={styles.moodEmoji}>😕</Text>
                <Text style={styles.moodName}>Sad</Text>
              </View>
              <View style={styles.moodChip}>
                <Text style={styles.moodEmoji}>😔</Text>
                <Text style={styles.moodName}>Unhappy</Text>
              </View>
              <View style={styles.moodChip}>
                <Text style={styles.moodEmoji}>😴</Text>
                <Text style={styles.moodName}>Tired</Text>
              </View>
            </View>
          </View>

          {/* Benefits Section */}
          <View style={styles.benefitsSection}>
            <Text style={styles.sectionTitle}>✨ Benefits</Text>
            <View style={styles.benefitItem}>
              <Text style={styles.benefitIcon}>🧠</Text>
              <Text style={styles.benefitText}>
                Understand your emotional state better
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.benefitIcon}>💚</Text>
              <Text style={styles.benefitText}>
                Improve mental wellness with expert tips
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.benefitIcon}>🎼</Text>
              <Text style={styles.benefitText}>
                Experience therapeutic music therapy
              </Text>
            </View>
            <View style={styles.benefitItem}>
              <Text style={styles.benefitIcon}>📈</Text>
              <Text style={styles.benefitText}>
                Track and manage your emotions effectively
              </Text>
            </View>
          </View>

          {/* Bottom Section */}
          <View style={styles.bottomSection}>
            <Text style={styles.bottomText}>
              Your privacy is important. All processing happens on-device.
            </Text>
          </View>
        </ScrollView>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  gradient: {
    flex: 1,
    backgroundColor: '#667eea',
  },
  scrollContent: {
    paddingBottom: 40,
  },
  header: {
    paddingTop: 60,
    paddingHorizontal: 24,
    alignItems: 'center',
    marginBottom: 30,
  },
  appTitle: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#fff',
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  brandName: {
    fontSize: 24,
    fontWeight: '600',
    color: 'rgba(255, 255, 255, 0.95)',
    marginTop: 4,
    letterSpacing: 2,
    textTransform: 'uppercase',
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255, 255, 255, 0.9)',
    marginTop: 8,
    textAlign: 'center',
  },
  mainCard: {
    backgroundColor: '#fff',
    marginHorizontal: 24,
    borderRadius: 30,
    padding: 32,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 12,
    marginBottom: 30,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 20,
  },
  mainIcon: {
    fontSize: 60,
  },
  mainTitle: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  mainDescription: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 24,
  },
  startButton: {
    backgroundColor: '#667eea',
    paddingHorizontal: 40,
    paddingVertical: 16,
    borderRadius: 30,
    shadowColor: '#667eea',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 8,
  },
  startButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 40,
    paddingVertical: 14,
    borderRadius: 30,
    marginTop: 12,
    borderWidth: 2,
    borderColor: '#4CAF50',
  },
  secondaryButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  featureCard: {
    width: (width - 48) / 2,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 6,
  },
  featureIcon: {
    fontSize: 40,
    marginBottom: 8,
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 6,
  },
  featureText: {
    fontSize: 13,
    color: '#666',
    textAlign: 'center',
    lineHeight: 18,
  },
  moodsSection: {
    paddingHorizontal: 24,
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 16,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  moodsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  moodChip: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    width:"48%",
    gap: 8,
  },
  moodEmoji: {
    fontSize: 24,
  },
  moodName: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
  benefitsSection: {
    paddingHorizontal: 24,
    marginBottom: 30,
  },
  benefitItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
  },
  benefitIcon: {
    fontSize: 28,
    marginRight: 16,
  },
  benefitText: {
    flex: 1,
    fontSize: 15,
    color: '#333',
    lineHeight: 20,
  },
  bottomSection: {
    paddingHorizontal: 24,
    alignItems: 'center',
  },
  bottomText: {
    fontSize: 13,
    color: 'rgba(255, 255, 255, 0.8)',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});
