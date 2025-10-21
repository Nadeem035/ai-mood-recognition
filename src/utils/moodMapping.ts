import type { Face } from '@react-native-ml-kit/face-detection';

export const getMoodFromFace = (face: Face): string => {
  console.log('🎭 Analyzing mood from face data...');
  
  // Get probability data with fallbacks
  const smile = face.smilingProbability ?? null;
  const leftEye = face.leftEyeOpenProbability ?? null;
  const rightEye = face.rightEyeOpenProbability ?? null;

  console.log('📊 Probabilities:', { smile, leftEye, rightEye });

  // If no classification data available
  if (smile === null) {
    console.log('⚠️ No smile probability data available');
    return "Face Detected 😐";
  }

  // Detect if eyes are closed (might be tired or sad)
  if (leftEye !== null && rightEye !== null) {
    const eyesClosed = leftEye < 0.2 && rightEye < 0.2;
    const eyesSemiClosed = (leftEye + rightEye) / 2 < 0.4;
    
    if (eyesClosed) {
      console.log('😴 Eyes closed detected');
      return "Tired 😴";
    }
    
    if (eyesSemiClosed && smile < 0.3) {
      console.log('😔 Tired/Sad detected');
      return "Tired 😔";
    }
  }

  // Detect mood based on smile probability with adjusted thresholds
  console.log(`😊 Smile level: ${(smile * 100).toFixed(1)}%`);
  
  if (smile >= 0.8) {
    console.log('✨ Very Happy detected!');
    return "Very Happy 😄";
  }
  
  if (smile >= 0.6) {
    console.log('😊 Happy detected!');
    return "Happy 😊";
  }
  
  if (smile >= 0.45) {
    console.log('🙂 Calm/Content detected');
    return "Content 🙂";
  }
  
  if (smile >= 0.3) {
    console.log('😐 Neutral detected');
    return "Neutral 😐";
  }
  
  if (smile >= 0.15) {
    console.log('😕 Slightly Sad detected');
    return "Sad 😕";
  }
  
  console.log('😔 Unhappy detected');
  return "Unhappy 😔";
};
