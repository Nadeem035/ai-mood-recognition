# AI Mood Recognition (Aura Balance)

A React Native app that reads your mood from your face and suggests wellness tips, music and activities to match.

It takes a photo with the front camera every two seconds, finds your face with Google ML Kit, and estimates your mood from how much you are smiling and how open your eyes are.

## Features

- **Live mood detection** with seven moods: Very Happy, Happy, Content, Neutral, Sad, Unhappy and Tired
- **Wellness tips and activities** matched to the detected mood
- **Mood-based music** you can play and stop from the wellness panel
- **Browse all tips** from the dashboard without using the camera
- **On-device detection:** the app does not upload your photos

## How it works

| Step | What happens | Code |
|---|---|---|
| 1 | The camera takes a photo every 2 seconds | `src/components/CameraView.tsx` |
| 2 | ML Kit finds the face and returns smile and eye-open scores | `src/hooks/useMoodDetection.ts` |
| 3 | The scores are matched to a mood | `src/utils/moodMapping.ts` |
| 4 | The app shows tips, music and activities for that mood | `src/components/WellnessPanel.tsx` |

Closed eyes are read as Tired. Otherwise the smile score decides the mood:

| Smile score | Mood |
|---|---|
| 0.80 and above | Very Happy |
| 0.60 to 0.79 | Happy |
| 0.45 to 0.59 | Content |
| 0.30 to 0.44 | Neutral |
| 0.15 to 0.29 | Sad |
| Below 0.15 | Unhappy |

## Tech stack

- React Native 0.82, React 19 and TypeScript
- [react-native-vision-camera](https://github.com/mrousavy/react-native-vision-camera) for the camera
- [@react-native-ml-kit/face-detection](https://www.npmjs.com/package/@react-native-ml-kit/face-detection) for face detection
- react-native-sound for audio

## Getting started

You need Node.js 20 or newer and the [React Native development environment](https://reactnative.dev/docs/set-up-your-environment). Use a real phone if you can, because the app needs a front camera.

```sh
git clone https://github.com/Nadeem035/ai-mood-recognition.git
cd ai-mood-recognition
npm install
```

Start Metro:

```sh
npm start
```

Then, in a second terminal, run the app on Android:

```sh
npm run android
```

Or on iOS (macOS only):

```sh
bundle install
cd ios && bundle exec pod install && cd ..
npm run ios
```

Allow camera access when the app asks for it.

## Good to know

- **Mood is an estimate.** It is based only on your smile and eyes, so it cannot tell how you really feel. This app is not a medical or mental health tool.
- **Music needs your own files.** The repository does not include audio, so the app streams short sample clips. To use your own, add the files named in `src/services/musicService.ts` to the Android and iOS projects.

## More documentation

- [Quick reference](QUICK_REFERENCE.md)
- [Complete documentation](COMPLETE_DOCUMENTATION.md)
- [Workflow diagram](VISUAL_WORKFLOW_DIAGRAM.md)

## License

[MIT](LICENSE)
