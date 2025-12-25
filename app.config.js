import 'dotenv/config';

export default {
  expo: {
    name: "profile-signup",
    slug: "profile-signup",
    version: "1.0.0",

    orientation: "portrait",
    userInterfaceStyle: "light",

    icon: "./assets/icon.png",

    splash: {
      image: "./assets/splash.png",
      resizeMode: "contain",
      backgroundColor: "#ffffff",
    },

    android: {
      package: "com.anonymous.profile-signup",
      config: {
        googleMaps: {
          apiKey: process.env.GOOGLE_MAPS_API_KEY,
        },
      },
      adaptiveIcon: {
        foregroundImage: "./assets/adaptive-icon.png",
        backgroundColor: "#ffffff",
      },
    },
  },
};