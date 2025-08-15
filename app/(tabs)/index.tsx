import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import React, { useEffect, useMemo, useRef } from "react";
import {
  Alert,
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import * as Haptics from "expo-haptics";

export default function DashboardScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  // Animation values
  const fadeAnim = useMemo(() => new Animated.Value(0), []);
  const slideAnim = useMemo(() => new Animated.Value(50), []);

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start();
  }, [fadeAnim, slideAnim]);

  // Show weekly progress notification
  useEffect(() => {
    const timer = setTimeout(() => {
      Alert.alert(
        "Weekly Progress Update! 📊",
        "You've applied to 12 jobs this week. Great job staying consistent! Keep up the momentum! 💪",
        [
          {
            text: "Thanks!",
            style: "default",
          },
          {
            text: "View Stats",
            onPress: () => {
              // Navigate to detailed stats
              console.log("View detailed statistics");
            },
          },
        ],
        { cancelable: true }
      );
    }, 3000); // Show after 3 seconds

    return () => clearTimeout(timer);
  }, []);

  const SummaryCard = ({ title, value, icon, color }: any) => (
    <Animated.View
      style={[
        styles.summaryCard,
        { backgroundColor: colors.card, shadowColor: colors.shadow },
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      <View style={[styles.iconContainer, { backgroundColor: color + "20" }]}>
        <IconSymbol name={icon} size={24} color={color} />
      </View>
      <Text style={[styles.summaryValue, { color: colors.text }]}>{value}</Text>
      <Text style={[styles.summaryTitle, { color: colors.text }]}>{title}</Text>
    </Animated.View>
  );

  const JobCard = ({ title, company, status, color }: any) => {
    const scaleAnim = useRef(new Animated.Value(1)).current;

    const handlePressIn = () => {
      Animated.spring(scaleAnim, {
        toValue: 0.97,
        useNativeDriver: true,
        speed: 40,
        bounciness: 6,
      }).start();
    };

    const handlePressOut = () => {
      Animated.spring(scaleAnim, {
        toValue: 1,
        useNativeDriver: true,
        speed: 40,
        bounciness: 6,
      }).start();
    };

    return (
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <TouchableOpacity
          activeOpacity={0.85}
          style={[
            styles.jobCard,
            { backgroundColor: color + "10", shadowColor: color },
          ]}
          onPressIn={handlePressIn}
          onPressOut={handlePressOut}
          onPress={() => {
            Alert.alert(title, `Company: ${company}\nStatus: ${status}`);
          }}
          accessibilityLabel={`Job: ${title} at ${company}, status: ${status}`}
        >
          <View style={styles.jobHeader}>
            <Text style={[styles.jobTitle, { color }]} numberOfLines={1}>
              {title}
            </Text>
            <View
              style={[styles.statusBadge, { backgroundColor: color + "20" }]}
            >
              <Text style={[styles.statusText, { color }]}>{status}</Text>
            </View>
          </View>
          <Text style={[styles.companyText, { color }]} numberOfLines={1}>
            {company}
          </Text>
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const ProgressChart = () => (
    <Animated.View
      style={[
        styles.chartContainer,
        { backgroundColor: colors.card, shadowColor: colors.shadow },
        { opacity: fadeAnim, transform: [{ scale: fadeAnim }] },
      ]}
    >
      <Text style={[styles.chartTitle, { color: colors.text }]}>
        Application Progress
      </Text>
      <View style={styles.chartBars}>
        {[
          { label: "Applied", value: 12, color: colors.warning },
          { label: "Interview", value: 5, color: colors.info },
          { label: "Offer", value: 2, color: colors.success },
          { label: "Rejected", value: 3, color: colors.error },
        ].map((item, index) => (
          <View key={index} style={styles.barContainer}>
            <View style={styles.barLabels}>
              <Text style={[styles.barLabel, { color: colors.text }]}>
                {item.label}
              </Text>
              <Text style={[styles.barValue, { color: colors.text }]}>
                {item.value}
              </Text>
            </View>
            <View
              style={[styles.barBackground, { backgroundColor: colors.shadow }]}
            >
              <Animated.View
                style={[
                  styles.barFill,
                  {
                    backgroundColor: item.color,
                    width: `${(item.value / 12) * 100}%`,
                  },
                ]}
              />
            </View>
          </View>
        ))}
      </View>
    </Animated.View>
  );

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good morning";
    if (hour < 18) return "Good afternoon";
    return "Good evening";
  };

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Welcome Banner */}
        <Animated.View
          style={[
            styles.welcomeBanner,
            { backgroundColor: colors.primary },
            { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
          ]}
        >
          <View>
            <Text style={styles.welcomeText}>{getGreeting()} Angela 👋</Text>
            <Text style={styles.welcomeSubtext}>
              Track your job search progress
            </Text>
          </View>
          <IconSymbol name="person.circle.fill" size={48} color="#FFFFFF" />
        </Animated.View>

        {/* Summary Cards */}
        <View style={styles.summaryContainer}>
          <SummaryCard
            title="Applications Sent"
            value="12"
            icon="paper-plane" // valid Ionicon
            color={colors.primary}
          />
          <SummaryCard
            title="Interviews"
            value="5"
            icon="calendar" // valid Ionicon
            color={colors.info}
          />
          <SummaryCard
            title="Offers"
            value="2"
            icon="star" // <-- changed from "star.fill" to "star"
            color={colors.success}
          />
        </View>

        {/* Recent Jobs */}
        <View style={styles.section}>
          <Text style={[styles.sectionTitle, { color: colors.text }]}>
            Recent Applications
          </Text>
          {false ? ( // Replace 'false' with your jobs array check
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.jobsScroll}
            >
              <JobCard
                title="Senior React Developer"
                company="Google"
                status="Interview"
                color={colors.info}
              />
              <JobCard
                title="Full Stack Engineer"
                company="Microsoft"
                status="Applied"
                color={colors.warning}
              />
              <JobCard
                title="Frontend Developer"
                company="Apple"
                status="Offer"
                color={colors.success}
              />
              <JobCard
                title="Software Engineer"
                company="Amazon"
                status="Rejected"
                color={colors.error}
              />
            </ScrollView>
          ) : (
            <Text style={[styles.emptyState, { backgroundColor: colors.card }]}>
              No recent applications yet. Tap + to add your first job!
            </Text>
          )}
        </View>

        {/* Progress Chart */}
        <View style={styles.section}>
          <ProgressChart />
        </View>
      </ScrollView>

      <TouchableOpacity
        style={styles.fab}
        activeOpacity={0.8}
        onPress={() => {
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
          Alert.alert("Add Job", "Navigate to add job screen/modal.");
        }}
        accessibilityLabel="Add a new job"
      >
        <Text style={styles.fabIcon}>＋</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  welcomeBanner: {
    margin: 20,
    padding: 20,
    borderRadius: 20,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
  },
  welcomeText: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 4,
  },
  welcomeSubtext: {
    fontSize: 16,
    color: "#FFFFFF",
    opacity: 0.9,
  },
  summaryContainer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    gap: 12,
  },
  summaryCard: {
    flex: 1,
    padding: 16,
    borderRadius: 20,
    alignItems: "center",
    backgroundColor: "#f8fafd",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 4,
  },
  summaryTitle: {
    fontSize: 12,
    opacity: 0.7,
    textAlign: "center",
  },
  section: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 16,
  },
  jobsScroll: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  jobCard: {
    width: 200,
    padding: 16,
    borderRadius: 20,
    marginRight: 12,
    backgroundColor: "#f8fafd",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  jobHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  jobTitle: {
    fontSize: 16,
    fontWeight: "600",
    flex: 1,
    marginRight: 8,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "600",
  },
  companyText: {
    fontSize: 14,
    opacity: 0.7,
  },
  chartContainer: {
    padding: 20,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },
  chartTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 20,
  },
  chartBars: {
    gap: 16,
  },
  barContainer: {
    gap: 8,
  },
  barLabels: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  barLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  barValue: {
    fontSize: 14,
    fontWeight: "600",
  },
  barBackground: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  barFill: {
    height: "100%",
    borderRadius: 4,
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#007AFF",
    justifyContent: "center",
    alignItems: "center",
    elevation: 4,
  },
  fabIcon: {
    fontSize: 28,
    color: "#FFFFFF",
    lineHeight: 28,
  },
  emptyState: {
    textAlign: "center",
    color: "#777",
    padding: 20,
    borderRadius: 12,
    marginTop: 12,
  },
});
