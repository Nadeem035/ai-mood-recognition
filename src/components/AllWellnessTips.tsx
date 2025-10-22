import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { wellnessData } from '../utils/wellnessData';

const { width } = Dimensions.get('window');

export const AllWellnessTips: React.FC = () => {
  const moods = Object.keys(wellnessData);

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Complete Wellness Guide</Text>
        <Text style={styles.headerSubtitle}>
          Tips for every mood - Find what you need
        </Text>
      </View>

      {/* All Mood Sections */}
      {moods.map((moodKey, index) => {
        const data = wellnessData[moodKey];
        return (
          <View key={moodKey} style={styles.moodSection}>
            {/* Mood Header */}
            <View style={[styles.moodHeader, { backgroundColor: data.color }]}>
              <Text style={styles.moodEmoji}>
                {getMoodEmoji(data.mood)}
              </Text>
              <View style={styles.moodHeaderText}>
                <Text style={styles.moodTitle}>{data.mood}</Text>
                <Text style={styles.moodCount}>
                  {data.tips.length} Tips • {data.activities.length} Activities
                </Text>
              </View>
            </View>

            {/* Wellness Tips */}
            <View style={styles.tipsSection}>
              <Text style={styles.sectionLabel}>💡 Wellness Tips</Text>
              {data.tips.map((tip, tipIndex) => (
                <View key={tipIndex} style={styles.tipItem}>
                  <View style={styles.tipBullet}>
                    <Text style={styles.tipBulletText}>{tipIndex + 1}</Text>
                  </View>
                  <Text style={styles.tipText}>{tip}</Text>
                </View>
              ))}
            </View>

            {/* Music Recommendation */}
            <View style={styles.musicSection}>
              <Text style={styles.sectionLabel}>🎵 Music Therapy</Text>
              <View style={styles.musicCard}>
                <Text style={styles.musicName}>{data.music.name}</Text>
                <Text style={styles.musicDescription}>
                  {data.music.description}
                </Text>
              </View>
            </View>

            {/* Activities */}
            <View style={styles.activitiesSection}>
              <Text style={styles.sectionLabel}>🌟 Suggested Activities</Text>
              <View style={styles.activitiesGrid}>
                {data.activities.map((activity, actIndex) => (
                  <View key={actIndex} style={styles.activityChip}>
                    <Text style={styles.activityText}>{activity}</Text>
                  </View>
                ))}
              </View>
            </View>

            {/* Divider (except for last item) */}
            {index < moods.length - 1 && <View style={styles.divider} />}
          </View>
        );
      })}

      {/* Bottom Spacing */}
      <View style={styles.bottomSpacing} />
    </ScrollView>
  );
};

const getMoodEmoji = (mood: string): string => {
  if (mood.includes('Very Happy')) return '😄';
  if (mood.includes('Happy')) return '😊';
  if (mood.includes('Content')) return '🙂';
  if (mood.includes('Neutral')) return '😐';
  if (mood.includes('Sad')) return '😕';
  if (mood.includes('Unhappy')) return '😔';
  if (mood.includes('Tired')) return '😴';
  return '😐';
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    backgroundColor: '#667eea',
    padding: 24,
    paddingTop: 20,
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    textAlign: 'center',
  },
  moodSection: {
    marginBottom: 8,
  },
  moodHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  moodEmoji: {
    fontSize: 40,
    marginRight: 16,
  },
  moodHeaderText: {
    flex: 1,
  },
  moodTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  moodCount: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.9)',
    fontWeight: '600',
  },
  tipsSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 12,
  },
  tipItem: {
    flexDirection: 'row',
    marginBottom: 12,
    alignItems: 'flex-start',
  },
  tipBullet: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#667eea',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
    marginTop: 2,
  },
  tipBulletText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold',
  },
  tipText: {
    flex: 1,
    fontSize: 15,
    color: '#555',
    lineHeight: 22,
  },
  musicSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  musicCard: {
    backgroundColor: '#f8f8f8',
    padding: 12,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#667eea',
  },
  musicName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  musicDescription: {
    fontSize: 14,
    color: '#666',
    lineHeight: 20,
  },
  activitiesSection: {
    backgroundColor: '#fff',
    marginHorizontal: 16,
    marginTop: 12,
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 2,
  },
  activitiesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  activityChip: {
    backgroundColor: '#E8F5E9',
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#4CAF50',
  },
  activityText: {
    color: '#2E7D32',
    fontSize: 14,
    fontWeight: '600',
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 32,
    marginTop: 20,
  },
  bottomSpacing: {
    height: 20,
  },
});
