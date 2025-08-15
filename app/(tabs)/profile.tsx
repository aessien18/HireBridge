import HireBridgeLogo from "@/components/HireBridgeLogo";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { useColorScheme, useThemeContext } from "@/hooks/useColorScheme";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  ScrollView,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ProfileScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const { setColorScheme, isSystemTheme, setIsSystemTheme } = useThemeContext();
  const [darkMode, setDarkMode] = useState(colorScheme === "dark");
  const [notifications, setNotifications] = useState(true);
  const [followUps, setFollowUps] = useState(true);
  const [interviewReminders, setInterviewReminders] = useState(true);

  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 600,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 500,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  // Sync darkMode state with actual color scheme
  useEffect(() => {
    setDarkMode(colorScheme === "dark");
  }, [colorScheme]);

  const handleDarkModeToggle = (value: boolean) => {
    setDarkMode(value);
    setColorScheme(value ? "dark" : "light");
  };

  const ProfileHeader = () => (
    <Animated.View
      style={[
        styles.profileHeader,
        { backgroundColor: colors.card, shadowColor: colors.shadow },
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      <View style={styles.avatarContainer}>
        <View style={[styles.avatar, { backgroundColor: colors.primary }]}>
          <HireBridgeLogo variant="icon" size={40} />
        </View>
        <TouchableOpacity style={styles.editAvatar}>
          <IconSymbol name="camera.fill" size={16} color={colors.text} />
        </TouchableOpacity>
      </View>
      <View style={styles.profileInfo}>
        <Text style={[styles.profileName, { color: colors.text }]}>
          Angela Chen
        </Text>
        <Text style={[styles.profileEmail, { color: colors.text }]}>
          angela.chen@email.com
        </Text>
        <View style={styles.profileStats}>
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.primary }]}>3</Text>
            <Text style={[styles.statLabel, { color: colors.text }]}>
              Resumes
            </Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.info }]}>86</Text>
            <Text style={[styles.statLabel, { color: colors.text }]}>
              Applications
            </Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statItem}>
            <Text style={[styles.statValue, { color: colors.success }]}>2</Text>
            <Text style={[styles.statLabel, { color: colors.text }]}>
              Offers
            </Text>
          </View>
        </View>
      </View>
    </Animated.View>
  );

  const SettingItem = ({
    icon,
    title,
    subtitle,
    action,
    onPress,
    disabled = false,
  }: any) => (
    <Animated.View
      style={[
        styles.settingItem,
        { backgroundColor: colors.card, shadowColor: colors.shadow },
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
        disabled && { opacity: 0.6 },
      ]}
    >
      <TouchableOpacity
        style={styles.settingContent}
        onPress={onPress}
        disabled={disabled}
      >
        <View
          style={[
            styles.settingIcon,
            { backgroundColor: colors.primary + "20" },
          ]}
        >
          <IconSymbol name={icon} size={20} color={colors.primary} />
        </View>
        <View style={styles.settingText}>
          <Text style={[styles.settingTitle, { color: colors.text }]}>
            {title}
          </Text>
          {subtitle && (
            <Text style={[styles.settingSubtitle, { color: colors.text }]}>
              {subtitle}
            </Text>
          )}
        </View>
        {action}
      </TouchableOpacity>
    </Animated.View>
  );

  const SwitchSetting = ({
    icon,
    title,
    subtitle,
    value,
    onValueChange,
    disabled = false,
  }: any) => (
    <SettingItem
      icon={icon}
      title={title}
      subtitle={subtitle}
      disabled={disabled}
      action={
        <Switch
          value={value}
          onValueChange={onValueChange}
          trackColor={{ false: colors.shadow, true: colors.primary + "40" }}
          thumbColor={value ? colors.primary : "#FFFFFF"}
          disabled={disabled}
        />
      }
    />
  );

  // Define types for settings items
  type SwitchSettingItem = {
    type: "switch";
    icon: string;
    title: string;
    subtitle: string;
    value: boolean;
    onValueChange: (value: boolean) => void;
    disabled?: boolean;
  };

  type ActionSettingItem = {
    type: "item";
    icon: string;
    title: string;
    subtitle: string;
    onPress: () => void;
  };

  type SettingsSection = {
    title: string;
    items: (SwitchSettingItem | ActionSettingItem)[];
  };

  const settingsSections: SettingsSection[] = [
    {
      title: "Appearance",
      items: [
        {
          type: "switch",
          icon: "gear",
          title: "Use System Theme",
          subtitle: "Follow your device's theme setting",
          value: isSystemTheme,
          onValueChange: (value: boolean) => {
            setIsSystemTheme(value);
            if (value) {
              setDarkMode(colorScheme === "dark");
            }
          },
        },
        {
          type: "switch",
          icon: "moon.fill",
          title: "Dark Mode",
          subtitle: "Switch between light and dark themes",
          value: darkMode,
          onValueChange: handleDarkModeToggle,
          disabled: isSystemTheme,
        },
      ],
    },
    {
      title: "Notifications",
      items: [
        {
          type: "switch",
          icon: "bell.fill",
          title: "Push Notifications",
          subtitle: "Receive notifications about your applications",
          value: notifications,
          onValueChange: setNotifications,
        },
        {
          type: "switch",
          icon: "calendar",
          title: "Interview Reminders",
          subtitle: "Get reminded about upcoming interviews",
          value: interviewReminders,
          onValueChange: setInterviewReminders,
        },
        {
          type: "switch",
          icon: "arrow.clockwise",
          title: "Follow-up Reminders",
          subtitle: "Reminders to follow up on applications",
          value: followUps,
          onValueChange: setFollowUps,
        },
      ],
    },
    {
      title: "Data & Storage",
      items: [
        {
          type: "item",
          icon: "doc.text",
          title: "Export Data",
          subtitle: "Download your application data",
          onPress: () => console.log("Export data"),
        },
        {
          type: "item",
          icon: "trash",
          title: "Clear Cache",
          subtitle: "Free up storage space",
          onPress: () => console.log("Clear cache"),
        },
      ],
    },
    {
      title: "Account",
      items: [
        {
          type: "item",
          icon: "person.circle",
          title: "Edit Profile",
          subtitle: "Update your personal information",
          onPress: () => console.log("Edit profile"),
        },
        {
          type: "item",
          icon: "lock",
          title: "Privacy Settings",
          subtitle: "Manage your privacy preferences",
          onPress: () => console.log("Privacy settings"),
        },
        {
          type: "item",
          icon: "questionmark.circle",
          title: "Help & Support",
          subtitle: "Get help and contact support",
          onPress: () => console.log("Help & support"),
        },
        {
          type: "item",
          icon: "arrow.right.square",
          title: "Log Out",
          subtitle: "Sign out of your account",
          onPress: () => console.log("Log out"),
        },
      ],
    },
  ];

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView>
        <ProfileHeader />
        <View style={styles.settingsContainer}>
          {settingsSections.map((section, sectionIndex) => (
            <View key={sectionIndex} style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                {section.title}
              </Text>
              {section.items.map((item, itemIndex) => (
                <View key={itemIndex} style={styles.settingWrapper}>
                  {item.type === "switch" ? (
                    <SwitchSetting
                      icon={item.icon}
                      title={item.title}
                      subtitle={item.subtitle}
                      value={(item as SwitchSettingItem).value}
                      onValueChange={(item as SwitchSettingItem).onValueChange}
                      disabled={(item as SwitchSettingItem).disabled}
                    />
                  ) : (
                    <SettingItem
                      icon={item.icon}
                      title={item.title}
                      subtitle={item.subtitle}
                      onPress={(item as ActionSettingItem).onPress}
                      action={
                        <IconSymbol
                          name="chevron.right"
                          size={16}
                          color={colors.text}
                        />
                      }
                    />
                  )}
                </View>
              ))}
            </View>
          ))}
        </View>

        {/* App Version */}
        <View style={styles.versionContainer}>
          <Text style={[styles.versionText, { color: colors.text }]}>
            HireBridge v1.0.0
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
  },
  settingsButton: {
    padding: 8,
  },
  profileHeader: {
    margin: 20,
    padding: 20,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  avatarContainer: {
    alignItems: "center",
    marginBottom: 16,
  },
  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  editAvatar: {
    padding: 8,
    borderRadius: 20,
    backgroundColor: "#F0F0F0",
  },
  profileInfo: {
    alignItems: "center",
  },
  profileName: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 4,
  },
  profileEmail: {
    fontSize: 14,
    opacity: 0.7,
    marginBottom: 16,
  },
  profileStats: {
    flexDirection: "row",
    alignItems: "center",
  },
  statItem: {
    alignItems: "center",
    flex: 1,
  },
  statValue: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 2,
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  statDivider: {
    width: 1,
    height: 30,
    backgroundColor: "#E0E0E0",
    marginHorizontal: 16,
  },
  settingsContainer: {
    paddingHorizontal: 20,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    marginLeft: 4,
  },
  settingWrapper: {
    marginBottom: 8,
  },
  settingItem: {
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  settingContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  settingIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },
  settingText: {
    flex: 1,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: "500",
    marginBottom: 2,
  },
  settingSubtitle: {
    fontSize: 14,
    opacity: 0.7,
  },
  versionContainer: {
    alignItems: "center",
    paddingVertical: 20,
  },
  versionText: {
    fontSize: 12,
    opacity: 0.6,
  },
});
