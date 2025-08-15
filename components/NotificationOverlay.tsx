import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import React, { useEffect } from "react";
import {
  Animated,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

type IconSymbolName =
  | "checkmark.circle.fill"
  | "exclamationmark.triangle.fill"
  | "xmark.circle.fill"
  | "info.circle.fill"
  | "xmark";

interface NotificationOverlayProps {
  visible: boolean;
  title: string;
  message: string;
  type?: "info" | "success" | "warning" | "error";
  onClose: () => void;
  onPress?: () => void;
}

export default function NotificationOverlay({
  visible,
  title,
  message,
  type = "info",
  onClose,
  onPress,
}: NotificationOverlayProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  // Animation values
  const slideAnim = React.useRef(new Animated.Value(-100)).current;
  const scaleAnim = React.useRef(new Animated.Value(0.8)).current;
  const opacityAnim = React.useRef(new Animated.Value(0)).current;

  const hideNotification = React.useCallback(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: -100,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(opacityAnim, {
        toValue: 0,
        duration: 300,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 0.8,
        duration: 300,
        useNativeDriver: true,
      }),
    ]).start(() => {
      onClose();
    });
  }, [onClose, opacityAnim, scaleAnim, slideAnim]);

  useEffect(() => {
    if (visible) {
      // Slide down with bounce
      Animated.sequence([
        Animated.parallel([
          Animated.timing(slideAnim, {
            toValue: 0,
            duration: 300,
            useNativeDriver: true,
          }),
          Animated.timing(opacityAnim, {
            toValue: 1,
            duration: 300,
            useNativeDriver: true,
          }),
        ]),
        Animated.spring(scaleAnim, {
          toValue: 1,
          tension: 100,
          friction: 8,
          useNativeDriver: true,
        }),
      ]).start();

      // Auto hide after 4 seconds
      const timer = setTimeout(() => {
        hideNotification();
      }, 4000);

      return () => clearTimeout(timer);
    } else {
      hideNotification();
    }
  }, [hideNotification, visible, opacityAnim, scaleAnim, slideAnim]);

  const getTypeColors = () => {
    switch (type) {
      case "success":
        return {
          bg: colors.success,
          icon: "checkmark.circle.fill" as IconSymbolName,
        };
      case "warning":
        return {
          bg: colors.warning,
          icon: "exclamationmark.triangle.fill" as IconSymbolName,
        };
      case "error":
        return {
          bg: colors.error,
          icon: "xmark.circle.fill" as IconSymbolName,
        };
      default:
        return { bg: colors.info, icon: "info.circle.fill" as IconSymbolName };
    }
  };

  const typeColors = getTypeColors();

  if (!visible) return null;

  return (
    <Animated.View style={[styles.container, { opacity: opacityAnim }]}>
      <Animated.View
        style={[
          styles.notification,
          {
            backgroundColor: colors.card,
            shadowColor: colors.shadow,
            transform: [{ translateY: slideAnim }, { scale: scaleAnim }],
          },
        ]}
      >
        <TouchableOpacity
          style={styles.notificationContent}
          onPress={onPress}
          activeOpacity={0.8}
        >
          <View
            style={[
              styles.iconContainer,
              { backgroundColor: typeColors.bg + "20" },
            ]}
          >
            <IconSymbol
              name={typeColors.icon}
              size={24}
              color={typeColors.bg}
            />
          </View>

          <View style={styles.textContainer}>
            <Text
              style={[styles.title, { color: colors.text }]}
              numberOfLines={1}
            >
              {title}
            </Text>
            <Text
              style={[styles.message, { color: colors.text }]}
              numberOfLines={2}
            >
              {message}
            </Text>
          </View>

          <TouchableOpacity
            style={styles.closeButton}
            onPress={hideNotification}
          >
            <IconSymbol name="xmark" size={16} color={colors.text} />
          </TouchableOpacity>
        </TouchableOpacity>
      </Animated.View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1000,
    paddingHorizontal: 16,
    paddingTop: 60, // Account for status bar
  },
  notification: {
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 12,
    elevation: 8,
  },
  notificationContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 2,
  },
  message: {
    fontSize: 14,
    opacity: 0.8,
    lineHeight: 18,
  },
  closeButton: {
    padding: 8,
    marginLeft: 8,
  },
});
