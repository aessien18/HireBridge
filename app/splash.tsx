import HireBridgeLogo from "@/components/HireBridgeLogo";
import { useColorScheme } from "@/hooks/useColorScheme";
import { router } from "expo-router";
import React, { useEffect } from "react";
import { Animated, StatusBar, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SplashScreen() {
  const colorScheme = useColorScheme();

  // Animation values
  const logoScale = React.useRef(new Animated.Value(0.8)).current;
  const logoOpacity = React.useRef(new Animated.Value(0)).current;
  const glowOpacity = React.useRef(new Animated.Value(0)).current;
  const textOpacity = React.useRef(new Animated.Value(0)).current;
  const loadingOpacity = React.useRef(new Animated.Value(0)).current;
  const loadingScale = React.useRef(new Animated.Value(0.5)).current;

  useEffect(() => {
    // Start animations
    const startAnimations = () => {
      // Logo entrance animation
      Animated.sequence([
        Animated.timing(logoOpacity, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.spring(logoScale, {
          toValue: 1,
          tension: 50,
          friction: 7,
          useNativeDriver: true,
        }),
      ]).start();

      // Glow animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowOpacity, {
            toValue: 1,
            duration: 1500,
            useNativeDriver: true,
          }),
          Animated.timing(glowOpacity, {
            toValue: 0.3,
            duration: 1500,
            useNativeDriver: true,
          }),
        ])
      ).start();

      // Text fade in
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 600,
        delay: 400,
        useNativeDriver: true,
      }).start();

      // Loading animation
      Animated.parallel([
        Animated.timing(loadingOpacity, {
          toValue: 1,
          duration: 400,
          delay: 800,
          useNativeDriver: true,
        }),
        Animated.spring(loadingScale, {
          toValue: 1,
          tension: 50,
          friction: 7,
          delay: 800,
          useNativeDriver: true,
        }),
      ]).start();
    };

    startAnimations();

    // Navigate after 2.5 seconds
    const timer = setTimeout(() => {
      router.replace("/welcome");
    }, 2500);

    return () => clearTimeout(timer);
  }, [
    glowOpacity,
    logoOpacity,
    logoScale,
    textOpacity,
    loadingOpacity,
    loadingScale,
  ]);

  const getGradientColors = () => {
    if (colorScheme === "dark") {
      return {
        start: "#0D1B2A",
        end: "#1B263B",
      };
    }
    return {
      start: "#4F8EF7",
      end: "#AEDFF7",
    };
  };

  const gradientColors = getGradientColors();

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar
        barStyle={colorScheme === "dark" ? "light-content" : "dark-content"}
        backgroundColor="transparent"
        translucent
      />

      {/* Gradient Background */}
      <View style={styles.gradientBackground}>
        <View
          style={[
            styles.gradientTop,
            { backgroundColor: gradientColors.start },
          ]}
        />
        <View
          style={[
            styles.gradientBottom,
            { backgroundColor: gradientColors.end },
          ]}
        />
      </View>

      {/* Logo Container */}
      <View style={styles.logoContainer}>
        {/* Glow Ring */}
        <Animated.View
          style={[
            styles.glowRing,
            {
              opacity: glowOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        />

        {/* Logo */}
        <Animated.View
          style={[
            styles.logo,
            {
              opacity: logoOpacity,
              transform: [{ scale: logoScale }],
            },
          ]}
        >
          <HireBridgeLogo variant="full" size={80} />
        </Animated.View>
      </View>

      {/* App Name */}
      <Animated.View
        style={[styles.appNameContainer, { opacity: textOpacity }]}
      >
        <Text style={styles.appName}>HireBridge</Text>
        <Text style={styles.appTagline}>
          Track every job, follow up with ease
        </Text>
      </Animated.View>

      {/* Loading Animation */}
      <Animated.View
        style={[
          styles.loadingContainer,
          {
            opacity: loadingOpacity,
            transform: [{ scale: loadingScale }],
          },
        ]}
      >
        <View style={styles.loadingDots}>
          <View style={[styles.dot, { backgroundColor: "#FFFFFF" }]} />
          <View style={[styles.dot, { backgroundColor: "#FFFFFF" }]} />
          <View style={[styles.dot, { backgroundColor: "#FFFFFF" }]} />
        </View>
      </Animated.View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  gradientBackground: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  gradientTop: {
    flex: 1,
  },
  gradientBottom: {
    flex: 1,
  },
  logoContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 40,
  },
  glowRing: {
    position: "absolute",
    width: 140,
    height: 140,
    borderRadius: 70,
    backgroundColor: "rgba(255, 255, 255, 0.1)",
    shadowColor: "#FFFFFF",
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 20,
    elevation: 10,
  },
  logo: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    elevation: 8,
  },
  appNameContainer: {
    alignItems: "center",
    marginBottom: 60,
  },
  appName: {
    fontSize: 36,
    fontWeight: "bold",
    color: "#FFFFFF",
    textAlign: "center",
    marginBottom: 8,
    letterSpacing: 1,
  },
  appTagline: {
    fontSize: 16,
    color: "#FFFFFF",
    opacity: 0.8,
    textAlign: "center",
    letterSpacing: 0.5,
  },
  loadingContainer: {
    position: "absolute",
    bottom: 100,
  },
  loadingDots: {
    flexDirection: "row",
    gap: 8,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    opacity: 0.7,
  },
});
