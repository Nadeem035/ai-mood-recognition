import React, { useState, useEffect } from 'react';
import { SafeAreaView, StatusBar, StyleSheet, Modal, TouchableOpacity, Text, View, LogBox } from 'react-native';
import { DashboardScreen } from './src/screens/DashboardScreen';
import { CameraView } from './src/components/CameraView';
import { WellnessPanel } from './src/components/WellnessPanel';
import { AllWellnessTips } from './src/components/AllWellnessTips';
import { playMoodMusic, stopMusic } from './src/services/musicService';

// Disable LogBox warnings in production
if (!__DEV__) {
  LogBox.ignoreAllLogs(true);
}

const App = () => {
  const [currentScreen, setCurrentScreen] = useState<'dashboard' | 'camera'>('dashboard');
  const [showWellness, setShowWellness] = useState(false);
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [currentMood, setCurrentMood] = useState('Neutral');

  const handleMoodChange = (mood: string) => {
    setCurrentMood(mood);
  };

  const handlePlayMusic = () => {
    if (isPlayingMusic) {
      stopMusic();
      setIsPlayingMusic(false);
    } else {
      playMoodMusic(currentMood);
      setIsPlayingMusic(true);
    }
  };

  const handleStartDetection = () => {
    setCurrentScreen('camera');
  };

  const handleViewWellness = () => {
    setShowWellness(true);
  };

  const handleBackToDashboard = () => {
    setCurrentScreen('dashboard');
    setShowWellness(false);
    if (isPlayingMusic) {
      stopMusic();
      setIsPlayingMusic(false);
    }
  };

  return (
    <>
      <StatusBar 
        barStyle="light-content" 
        backgroundColor={currentScreen === 'dashboard' ? '#667eea' : '#000'} 
      />
      <SafeAreaView style={styles.container}>
        {currentScreen === 'dashboard' ? (
          <>
            <DashboardScreen 
              onStartDetection={handleStartDetection}
              onViewWellness={handleViewWellness}
            />
            
            {/* Wellness Modal for Dashboard */}
            <Modal
              visible={showWellness}
              animationType="slide"
              transparent={true}
              onRequestClose={() => setShowWellness(false)}
            >
              <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>All Wellness Tips</Text>
                    <TouchableOpacity
                      onPress={() => setShowWellness(false)}
                      style={styles.closeButton}
                    >
                      <Text style={styles.closeButtonText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                  {/* Show ALL wellness tips from dashboard */}
                  <AllWellnessTips />
                </View>
              </View>
            </Modal>
          </>
        ) : (
          <>
            <CameraView onMoodChange={handleMoodChange} />
            
            {/* Back Button */}
            <TouchableOpacity
              style={styles.backButton}
              onPress={handleBackToDashboard}
            >
              <Text style={styles.backButtonText}>← Back</Text>
            </TouchableOpacity>

            {/* Wellness Button - Bottom Center */}
            <TouchableOpacity
              style={styles.wellnessButton}
              onPress={() => setShowWellness(true)}
            >
              <Text style={styles.wellnessButtonText}>💚 Wellness & Tips</Text>
            </TouchableOpacity>

            {/* Wellness Modal */}
            <Modal
              visible={showWellness}
              animationType="slide"
              transparent={true}
              onRequestClose={() => setShowWellness(false)}
            >
              <View style={styles.modalContainer}>
                <View style={styles.modalContent}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>Wellness & Music</Text>
                    <TouchableOpacity
                      onPress={() => setShowWellness(false)}
                      style={styles.closeButton}
                    >
                      <Text style={styles.closeButtonText}>✕</Text>
                    </TouchableOpacity>
                  </View>
                  <WellnessPanel
                    mood={currentMood}
                    onPlayMusic={handlePlayMusic}
                    isPlaying={isPlayingMusic}
                  />
                </View>
              </View>
            </Modal>
          </>
        )}
      </SafeAreaView>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
  },
  backButton: {
    position: 'absolute',
    top: 20,
    left: 20,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    borderRadius: 25,
    paddingHorizontal: 20,
    paddingVertical: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
    zIndex: 100,
  },
  backButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  wellnessButton: {
    position: 'absolute',
    bottom: 30,
    left: '50%',
    marginLeft: -100, // Half of button width for centering
    backgroundColor: '#4CAF50',
    borderRadius: 30,
    paddingHorizontal: 30,
    paddingVertical: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 10,
    zIndex: 100,
    minWidth: 200,
    alignItems: 'center',
  },
  wellnessButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#f5f5f5',
    borderTopLeftRadius: 30,
    borderTopRightRadius: 30,
    height: '80%',
    overflow: 'hidden',
    paddingBottom: 20,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 20,
    color: '#666',
    fontWeight: 'bold',
  },
});

export default App;
