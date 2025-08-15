import HireBridgeLogo from "@/components/HireBridgeLogo";
import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import React, { useEffect } from "react";
import {
  Animated,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Share,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function InsightsScreen() {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  const handleShare = async () => {
    try {
      const message = `
📊 HireBridge Insights

📈 Weekly Applications: 86 total
📅 Avg/Week: 12.3

🔄 Funnel Progress:
- Applied: 86
- Phone Screen: 24
- Technical: 12
- Onsite: 6
- Offer: 2

🎯 Outcome Summary:
- Offers: 2 (15%)
- Interviews: 8 (60%)
- Rejected: 3 (25%)

Shared via HireBridge 📤
    `.trim();

      await Share.share({ message });
    } catch (error) {
      console.error("Error sharing insights:", error);
    }
  };

  // Animation values
  const fadeAnim = React.useRef(new Animated.Value(0)).current;
  const chartScaleAnim = React.useRef(new Animated.Value(0.8)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(chartScaleAnim, {
        toValue: 1,
        tension: 50,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, [chartScaleAnim, fadeAnim]);

  const WeeklyChart = () => {
    const data = [8, 12, 15, 10, 18, 14, 9];
    const maxValue = Math.max(...data);
    const chartHeight = 120;

    // ✅ SHARE HANDLER

    return (
      <Animated.View
        style={[
          styles.chartContainer,
          { backgroundColor: colors.card, shadowColor: colors.shadow },
          { opacity: fadeAnim, transform: [{ scale: chartScaleAnim }] },
        ]}
      >
        <Text style={[styles.chartTitle, { color: colors.text }]}>
          Weekly Applications
        </Text>
        <View style={styles.chartContent}>
          <View style={styles.chartBars}>
            {data.map((value, index) => (
              <View key={index} style={styles.barContainer}>
                <Animated.View
                  style={[
                    styles.bar,
                    {
                      backgroundColor: colors.primary,
                      height: (value / maxValue) * chartHeight,
                    },
                  ]}
                />
                <Text style={[styles.barLabel, { color: colors.text }]}>
                  {["M", "T", "W", "T", "F", "S", "S"][index]}
                </Text>
              </View>
            ))}
          </View>
          <View style={styles.chartStats}>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.primary }]}>
                86
              </Text>
              <Text style={[styles.statLabel, { color: colors.text }]}>
                Total Apps
              </Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statValue, { color: colors.info }]}>
                12.3
              </Text>
              <Text style={[styles.statLabel, { color: colors.text }]}>
                Avg/Week
              </Text>
            </View>
          </View>
        </View>
      </Animated.View>
    );
  };

  const TimelineChart = () => {
    const timelineData = [
      { stage: "Applied", count: 86, color: colors.warning },
      { stage: "Phone Screen", count: 24, color: colors.info },
      { stage: "Technical", count: 12, color: colors.primary },
      { stage: "Onsite", count: 6, color: colors.accent },
      { stage: "Offer", count: 2, color: colors.success },
    ];

    return (
      <Animated.View
        style={[
          styles.chartContainer,
          { backgroundColor: colors.card, shadowColor: colors.shadow },
          { opacity: fadeAnim, transform: [{ scale: chartScaleAnim }] },
        ]}
      >
        <Text style={[styles.chartTitle, { color: colors.text }]}>
          Application Funnel
        </Text>
        <View style={styles.timelineContainer}>
          {timelineData.map((item, index) => (
            <View key={index} style={styles.timelineItem}>
              <View style={styles.timelineHeader}>
                <View
                  style={[styles.stageDot, { backgroundColor: item.color }]}
                />
                <Text style={[styles.stageText, { color: colors.text }]}>
                  {item.stage}
                </Text>
                <Text style={[styles.stageCount, { color: item.color }]}>
                  {item.count}
                </Text>
              </View>
              <View
                style={[styles.progressBar, { backgroundColor: colors.shadow }]}
              >
                <Animated.View
                  style={[
                    styles.progressFill,
                    {
                      backgroundColor: item.color,
                      width: `${(item.count / timelineData[0].count) * 100}%`,
                    },
                  ]}
                />
              </View>
              {index < timelineData.length - 1 && (
                <View
                  style={[styles.timelineArrow, { borderColor: colors.shadow }]}
                />
              )}
            </View>
          ))}
        </View>
      </Animated.View>
    );
  };

  const PieChart = () => {
    const data = [
      { label: "Offers", value: 2, color: colors.success, percentage: 15 },
      { label: "Interviews", value: 8, color: colors.info, percentage: 60 },
      { label: "Rejected", value: 3, color: colors.error, percentage: 25 },
    ];

    return (
      <Animated.View
        style={[
          styles.chartContainer,
          { backgroundColor: colors.card, shadowColor: colors.shadow },
          { opacity: fadeAnim, transform: [{ scale: chartScaleAnim }] },
        ]}
      >
        <Text style={[styles.chartTitle, { color: colors.text }]}>
          Success Rate
        </Text>
        <View style={styles.pieContainer}>
          <View style={styles.pieChart}>
            {data.map((item, index) => (
              <View key={index} style={styles.pieSlice}>
                <View style={[styles.slice, { backgroundColor: item.color }]} />
                <Text style={[styles.sliceLabel, { color: colors.text }]}>
                  {item.percentage}%
                </Text>
              </View>
            ))}
          </View>
          <View style={styles.legendContainer}>
            {data.map((item, index) => (
              <View key={index} style={styles.legendItem}>
                <View
                  style={[styles.legendDot, { backgroundColor: item.color }]}
                />
                <Text style={[styles.legendText, { color: colors.text }]}>
                  {item.label} ({item.value})
                </Text>
              </View>
            ))}
          </View>
        </View>
      </Animated.View>
    );
  };

  const FilterButtons = () => (
    <View style={styles.filterContainer}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {["All Time", "This Month", "This Week", "Custom"].map(
          (filter, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.filterButton,
                {
                  backgroundColor: index === 0 ? colors.primary : colors.card,
                  borderColor: colors.shadow,
                },
              ]}
            >
              <Text
                style={[
                  styles.filterText,
                  { color: index === 0 ? "#FFFFFF" : colors.text },
                ]}
              >
                {filter}
              </Text>
            </TouchableOpacity>
          )
        )}
      </ScrollView>
    </View>
  );

  return (
    <SafeAreaView
      style={[styles.container, { backgroundColor: colors.background }]}
    >
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <HireBridgeLogo variant="text" size={100} />
        </View>
        <TouchableOpacity style={styles.shareButton} onPress={handleShare}>
          <IconSymbol
            name="square.and.arrow.up"
            size={24}
            color={colors.text}
          />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <FilterButtons />

        <View style={styles.chartsContainer}>
          <WeeklyChart />
          <TimelineChart />
          <PieChart />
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
  headerLeft: {
    flex: 1,
  },
  shareButton: {
    padding: 8,
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 16,
  },
  filterButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
    borderWidth: 1,
  },
  filterText: {
    fontSize: 14,
    fontWeight: "500",
  },
  chartsContainer: {
    paddingHorizontal: 20,
  },
  chartContainer: {
    marginBottom: 20,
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
    marginBottom: 16,
  },
  chartContent: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 20,
  },
  chartBars: {
    flex: 1,
    flexDirection: "row",
    alignItems: "flex-end",
    height: 140,
    gap: 8,
  },
  barContainer: {
    flex: 1,
    alignItems: "center",
  },
  bar: {
    width: 20,
    borderRadius: 10,
    marginBottom: 8,
  },
  barLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  chartStats: {
    alignItems: "center",
    gap: 16,
  },
  statItem: {
    alignItems: "center",
  },
  statValue: {
    fontSize: 24,
    fontWeight: "bold",
  },
  statLabel: {
    fontSize: 12,
    opacity: 0.7,
  },
  timelineContainer: {
    gap: 16,
  },
  timelineItem: {
    position: "relative",
  },
  timelineHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
    gap: 12,
  },
  stageDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  stageText: {
    flex: 1,
    fontSize: 16,
    fontWeight: "500",
  },
  stageCount: {
    fontSize: 16,
    fontWeight: "bold",
  },
  progressBar: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    borderRadius: 4,
  },
  timelineArrow: {
    position: "absolute",
    bottom: -8,
    left: 6,
    width: 0,
    height: 0,
    borderLeftWidth: 4,
    borderRightWidth: 4,
    borderTopWidth: 8,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
  pieContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
  },
  pieChart: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#F0F0F0",
    justifyContent: "center",
    alignItems: "center",
  },
  pieSlice: {
    position: "absolute",
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  slice: {
    width: 80,
    height: 80,
    borderRadius: 40,
  },
  sliceLabel: {
    position: "absolute",
    fontSize: 12,
    fontWeight: "600",
  },
  legendContainer: {
    flex: 1,
    gap: 12,
  },
  legendItem: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  legendDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  legendText: {
    fontSize: 14,
    fontWeight: "500",
  },
});
