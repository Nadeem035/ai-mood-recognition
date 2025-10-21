import { useEffect, useState } from 'react';
import FaceDetection from '@react-native-ml-kit/face-detection';
import { getMoodFromFace } from '../utils/moodMapping';

export const useMoodDetection = (framePath: string | null): string => {
  const [mood, setMood] = useState<string>('Waiting... 😐');
  const [lastError, setLastError] = useState<string>('');

  useEffect(() => {
    const detectMood = async () => {
      if (!framePath) {
        setMood('Position your face �');
        return;
      }
      
      try {
        console.log('🔍 Detecting face from:', framePath);
        
        const faces = await FaceDetection.detect(framePath, {
          performanceMode: 'accurate',
          landmarkMode: 'all',
          contourMode: 'all',
          classificationMode: 'all',
          minFaceSize: 0.1,
        });
        
        console.log('✅ Found faces:', faces.length);
        
        if (faces.length > 0) {
          const face = faces[0];
          console.log('👤 Face data:', {
            smile: face.smilingProbability,
            leftEye: face.leftEyeOpenProbability,
            rightEye: face.rightEyeOpenProbability,
          });
          
          const moodText = getMoodFromFace(face);
          setMood(moodText);
          setLastError('');
        } else {
          setMood('No Face Detected 🤷‍♂️');
          console.log('⚠️ No face found in image');
        }
      } catch (err: any) {
        const errorMsg = err?.message || String(err);
        console.error('❌ Face detection error:', errorMsg);
        setLastError(errorMsg);
        setMood('Detection Error 😐');
      }
    };
    
    detectMood();
  }, [framePath]);

  return mood;
};
