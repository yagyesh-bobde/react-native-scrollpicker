# Assets

This directory contains demo assets for the React Native ScrollPicker component.

## Required Files

To complete the documentation, please add the following files to this directory:

### 1. `demo.gif`
- **Description**: Animated GIF showing the scroll picker in action
- **Recommended size**: 300px width
- **Content**: Should show scrolling through different options, highlighting selection
- **Recording tips**:
  - Use iOS Simulator or Android Emulator
  - Show smooth scrolling and snap-to-item behavior
  - Demonstrate multiple pickers with different styles

### 2. `screenshot-ios.png`
- **Description**: Static screenshot of the demo screen on iOS
- **Recommended size**: 250px width
- **Content**: Clean screenshot showing all three pickers from the demo

### 3. `screenshot-android.png`
- **Description**: Static screenshot of the demo screen on Android
- **Recommended size**: 250px width
- **Content**: Same layout as iOS but showing Android styling

## How to Record Demo GIF

### iOS Simulator
1. Open your demo app in iOS Simulator
2. Use QuickTime Player to record screen
3. Convert to GIF using online tools or ffmpeg:
   ```bash
   ffmpeg -i demo.mov -vf "fps=10,scale=300:-1:flags=lanczos" demo.gif
   ```

### Android Emulator
1. Use Android Studio's built-in screen recorder
2. Or use `adb shell screenrecord /sdcard/demo.mp4`
3. Convert to GIF as above

## File Naming Convention

- `demo.gif` - Main animated demo
- `screenshot-ios.png` - iOS static screenshot
- `screenshot-android.png` - Android static screenshot

Once you add these files, the README will automatically display them in the demo section.