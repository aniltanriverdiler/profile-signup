# 📝 Profile Signup Mobile App

A modern **React Native + Expo** mobile application featuring a complete profile signup form with beautiful UI. Built with **TypeScript**, **NativeWind (Tailwind CSS)**, **React Hook Form**, **React Native Maps**, and **Expo Image Picker** for seamless user experience.

---

## 💻 Source Code

🔗 **GitHub Repository:** [https://github.com/aniltanriverdiler/profile-signup.git](https://github.com/aniltanriverdiler/profile-signup.git)

---

## ✨ Features

### 📝 Signup Form
- ✅ **Profile Photo Upload:** Image picker with preview and download functionality
- ✅ **Full Name Input:** Text input field with validation
- ✅ **Email Input:** Email field with validation
- ✅ **Phone Number Input:** Masked phone number input (Turkish format: 05XX XXX XX XX)
- ✅ **Password Input:** Secure password field with show/hide toggle
- ✅ **Form Validation:** Comprehensive validation using React Hook Form
- ✅ **Map Coordinate Selection:** Interactive map in bottom sheet to select location coordinates
- ✅ **Social Signup:** Google and Apple sign-in buttons

### 🎨 Design & UI
- 🌈 **Gradient Background:** Beautiful blue gradient background
- ✨ **Modern UI:** Styled with **NativeWind (Tailwind CSS)** for React Native
- 📱 **Responsive Design:** Optimized for iOS and Android devices
- 🎨 **Custom Components:** Reusable form components (Input, ImageInput, MapSheet)
- 🗺️ **Interactive Maps:** React Native Maps with marker selection
- 📸 **Image Handling:** Profile photo upload with Expo Image Picker

### 📱 Mobile Features
- 📱 **Cross-Platform:** Works on both iOS and Android
- ⚡ **Fast Performance:** Optimized React Native components
- 🎯 **Native Feel:** Uses native components for authentic mobile experience
- 🔄 **React Hook Form:** Efficient form state management and validation
- 📞 **Phone Masking:** Automatic phone number formatting with react-native-mask-text
- 🗺️ **Bottom Sheet:** Smooth bottom sheet UI for map selection using @gorhom/bottom-sheet

---

## 📂 Project Structure

```
profile-signup/
├─ screens/
│  └─ SignUp.tsx              # Main signup screen component
├─ components/
│  └─ form/                   # Form components
│     ├─ Input.tsx           # Text input and image input components
│     └─ MapSheet.tsx        # Map bottom sheet component
├─ types/
│  └─ form.ts                # TypeScript type definitions for form
├─ utils/
│  ├─ index.ts               # Utility functions exports
│  └─ downloadFile.ts        # Image saving functionality
├─ assets/                    # Static assets (images, icons)
│  └─ icons/                 # App icons (Google, Apple)
├─ App.tsx                    # Root app component
├─ app.config.js              # Expo configuration
├─ package.json               # Dependencies and scripts
├─ tsconfig.json              # TypeScript configuration
├─ tailwind.config.js         # Tailwind CSS configuration
├─ metro.config.js            # Metro bundler configuration
├─ babel.config.js            # Babel configuration
├─ global.css                 # Global styles
└─ README.md                  # Project documentation
```

---

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn
- Expo CLI (`npm install -g expo-cli`) or use `npx expo`
- iOS Simulator (for Mac) or Android Studio (for Android development)
- Expo Development Build (required - cannot run with Expo Go)

### Installation Steps

1️⃣ **Clone the repository:**
```bash
git clone https://github.com/aniltanriverdiler/profile-signup.git
cd profile-signup
```

2️⃣ **Install dependencies:**
```bash
npm install
```

3️⃣ **Start the development server:**
```bash
npm start
# or
npx expo start
```

4️⃣ **Run on your device:**
- **iOS:** Press `i` in the terminal or run `npm run ios`
- **Android:** Press `a` in the terminal or run `npm run android`
- **Web:** Press `w` in the terminal or run `npm run web`

### Available Scripts

- `npm start` - Start Expo development server
- `npm run android` - Run on Android device/emulator
- `npm run ios` - Run on iOS simulator
- `npm run web` - Run on web browser
- `npm run lint` - Run ESLint and Prettier checks
- `npm run format` - Format code with ESLint and Prettier

---

## 🏗️ Tech Stack

- ⚛️ **React Native 0.81.5** – Cross-platform mobile framework
- 🟦 **TypeScript ~5.9.2** – Type-safe development
- ⚛️ **React 19.1.0** – Latest React version
- 🚀 **Expo ~54.0.0** – Development platform and tooling
- 🎨 **NativeWind (latest)** – Tailwind CSS for React Native
- 🎨 **Tailwind CSS 3.4.0** – Utility-first CSS framework
- 📝 **React Hook Form 7.69.0** – Form state management and validation
- 🗺️ **React Native Maps 1.20.1** – Map component for location selection
- 📸 **Expo Image Picker ~17.0.10** – Image selection from gallery
- 🎯 **React Native Mask Text 0.15.0** – Input masking for phone numbers
- 📋 **@gorhom/bottom-sheet 5.2.8** – Bottom sheet component for maps
- ⚡ **React Native Reanimated ~4.1.1** – High-performance animations
- 📦 **@expo/vector-icons** – Icon library (Feather icons)
- 🛡️ **React Native Safe Area Context ~5.6.0** – Safe area handling
- 🎨 **Expo Linear Gradient ~15.0.8** – Gradient backgrounds
- 💾 **Expo File System** – File system operations for image saving

---

## 🎮 How to Use

1️⃣ **Start the App** – Run `npm start` to launch the Expo development server  
2️⃣ **Open on Device** – Use Expo Go app (iOS/Android) or simulator  
3️⃣ **Upload Profile Photo** – Tap the profile photo circle to select an image from gallery  
4️⃣ **Fill Form Fields** – Enter your information:
   - Full Name
   - Email address
   - Phone Number (automatically formatted)
   - Password (with show/hide toggle)
5️⃣ **Select Location** – Tap "Choose coordinates" button to open map and select your location  
6️⃣ **Form Validation** – Real-time validation with error messages  
7️⃣ **Submit Form** – Tap "Create account" button to submit  
8️⃣ **Social Signup** – Alternatively, use Google or Apple sign-in buttons  

---

## 📱 Screens

### 📝 Signup Screen

- **Profile Photo Upload** – Circular image picker with:
  - Tap to select image from gallery
  - Image preview
  - Download button to save image locally
  
- **Form Fields** – Input fields with validation:
  - **Full Name** – Text input with required validation
  - **Email** – Email input with required validation
  - **Phone Number** – Masked input (Turkish format: 05XX XXX XX XX)
  - **Password** – Secure input with show/hide toggle and required validation
  
- **Map Coordinate Selection** – Interactive map in bottom sheet:
  - Tap "Choose coordinates" to open map
  - Tap on map to select location
  - Marker shows selected coordinates
  - Required field validation
  
- **Social Signup Options**:
  - Google sign-in button
  - Apple sign-in button
  
- **Submit Button** – "Create account" button with form validation

---

## 📌 Technical Notes

- **Cross-Platform** – Built with React Native for iOS and Android support
- **Expo SDK** – Uses Expo SDK for development and deployment
- **NativeWind Styling** – Tailwind CSS utilities for React Native components
- **TypeScript** – Full type safety throughout the application
- **Form Management** – React Hook Form for efficient form state and validation
- **Image Handling** – Expo Image Picker for gallery access and file system for saving
- **Map Integration** – React Native Maps with interactive marker selection
- **Bottom Sheet UI** – Smooth bottom sheet component for map selection
- **Phone Masking** – Automatic phone number formatting with react-native-mask-text
- **Gradient Background** – Beautiful blue gradient using Expo Linear Gradient
- **Performance Optimized** – Uses React Native optimizations and native components

---

## 🔮 Future Enhancements

- ✅ **Enhanced Validation** – More comprehensive form validation rules (email format, password strength)
- 🌐 **API Integration** – Connect to backend API for user registration
- 🔒 **Secure Storage** – Enhanced security for stored user data
- 📧 **Email Verification** – Email verification flow after signup
- 🔐 **Password Strength Indicator** – Visual password strength meter
- 📱 **Biometric Authentication** – Face ID / Touch ID support for social sign-in
- 🎨 **Theme Support** – Light/dark mode toggle
- 🌍 **Internationalization** – Multi-language support
- 📊 **Analytics** – Track user signup events
- 🗺️ **Location Services** – Auto-detect current location on map
- 📸 **Camera Support** – Take photo directly from camera
- 🔄 **Form Persistence** – Save form data locally if user closes app

---

## 🤝 Contributing

💡 Have an idea or found a bug?

- 🍴 **Fork the repository**
- 🌿 **Create a feature branch** (`git checkout -b feature/amazing-feature`)
- 💻 **Make your changes** and test thoroughly on both iOS and Android
- 📝 **Commit your changes** (`git commit -m 'Add amazing feature'`)
- 🚀 **Push to the branch** (`git push origin feature/amazing-feature`)
- 🔄 **Open a Pull Request**

### Development Guidelines

- Follow the existing code style and conventions
- Write clear commit messages
- Test on both iOS and Android platforms
- Ensure responsive design for different screen sizes
- Update documentation as needed
- Use TypeScript for type safety
- Follow React Native best practices
- Maintain consistent styling with NativeWind/Tailwind

---

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## 🙏 Acknowledgments

- **Expo Team** – For the amazing React Native development platform
- **React Native Community** – For the incredible cross-platform framework
- **NativeWind** – For bringing Tailwind CSS to React Native
- **React Navigation** – For the powerful navigation solution
- **Zustand** – For the lightweight state management library
- **Open Source Community** – For the amazing libraries and tools
- **All Contributors** – Who help make this project better