import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

interface EmptyStateProps {
  type: "tracker" | "notes" | "insights";
  onAction?: () => void;
  actionText?: string;
}

export default function EmptyState({
  type,
  onAction,
  actionText,
}: EmptyStateProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];

  const getEmptyStateData = () => {
    switch (type) {
      case "tracker":
        return {
          icon: "briefcase",
          title: "No applications yet",
          message:
            "Start tracking your job search by adding your first application.",
          actionText: actionText || "Add First Job",
        };
      case "notes":
        return {
          icon: "note.text",
          title: "No notes yet",
          message:
            "Add notes to your job applications to keep track of important details.",
          actionText: actionText || "Add Note",
        };
      case "insights":
        return {
          icon: "chart.bar",
          title: "No data to show",
          message:
            "Start adding job applications to see your progress insights.",
          actionText: actionText || "Add Application",
        };
      default:
        return {
          icon: "questionmark.circle",
          title: "Nothing here",
          message: "This section is empty.",
          actionText: actionText || "Get Started",
        };
    }
  };

  const data = getEmptyStateData();

  return (
    <View style={styles.container}>
      <View
        style={[
          styles.iconContainer,
          { backgroundColor: colors.primary + "20" },
        ]}
      >
        <IconSymbol name={data.icon as any} size={48} color={colors.primary} />
      </View>

      <Text style={[styles.title, { color: colors.text }]}>{data.title}</Text>

      <Text style={[styles.message, { color: colors.text }]}>
        {data.message}
      </Text>

      {onAction && (
        <TouchableOpacity
          style={[styles.actionButton, { backgroundColor: colors.primary }]}
          onPress={onAction}
          activeOpacity={0.8}
        >
          <Text style={styles.actionButtonText}>{data.actionText}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingHorizontal: 40,
  },
  iconContainer: {
    width: 100,
    height: 100,
    borderRadius: 50,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 12,
  },
  message: {
    fontSize: 16,
    textAlign: "center",
    lineHeight: 24,
    opacity: 0.7,
    marginBottom: 32,
  },
  actionButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 3,
  },
  actionButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
});
