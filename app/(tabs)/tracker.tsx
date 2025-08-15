import React, { useState } from "react";
import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  LayoutAnimation,
  Platform,
  UIManager,
  TouchableOpacity,
} from "react-native";
import { useRouter } from "expo-router";

import { Ionicons } from "@expo/vector-icons";
import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";

dayjs.extend(relativeTime);

if (
  Platform.OS === "android" &&
  UIManager.setLayoutAnimationEnabledExperimental
) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

const STATUS_OPTIONS = [
  { title: "Applied", color: "#FFA500", icon: "paper-plane" },
  { title: "Interviewing", color: "#007AFF", icon: "person" },
  { title: "Offer", color: "#28A745", icon: "checkmark-done" },
  { title: "Rejected", color: "#dc3545", icon: "close-circle" },
  { title: "Ghosted", color: "#6c757d", icon: "time" },
];

type StatusType = "Applied" | "Interviewing" | "Offer" | "Rejected" | "Ghosted";

interface Job {
  id: string;
  title: string;
  company: string;
  status: StatusType;
  createdAt: Date;
  jobType?: string;
  location?: string;
  dateApplied?: Date;
  notes?: string;
}

const getStatusMeta = (status: StatusType) =>
  STATUS_OPTIONS.find((s) => s.title === status)!;

const JobCard: React.FC<{
  job: Job;
  onDelete: (id: string) => void;
}> = ({ job, onDelete }) => {
  const statusMeta = getStatusMeta(job.status);
  return (
    <View style={[styles.card, { borderLeftColor: statusMeta.color }]}>
      <View style={{ flex: 1 }}>
        <Text style={styles.cardTitle}>{job.title}</Text>
        <Text style={styles.cardCompany}>{job.company}</Text>
        {job.location && (
          <Text style={styles.cardLocation}>{job.location}</Text>
        )}
        <Text style={styles.cardTime}>{dayjs(job.createdAt).fromNow()}</Text>
      </View>
      <TouchableOpacity
        onPress={() => {
          LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
          onDelete(job.id);
        }}
        style={styles.deleteBtn}
        accessibilityLabel="Delete job"
      >
        <Ionicons name="trash-outline" size={20} color="#ff3b30" />
      </TouchableOpacity>
    </View>
  );
};

const StatusColumn: React.FC<{
  status: StatusType;
  jobs: Job[];
  onDelete: (id: string) => void;
}> = ({ status, jobs, onDelete }) => {
  const meta = getStatusMeta(status);
  return (
    <View style={styles.column}>
      <View style={styles.columnHeader}>
        <Ionicons name={meta.icon as any} size={22} color={meta.color} />
        <Text style={styles.columnTitle}>{meta.title}</Text>
        <Text style={styles.columnCount}>({jobs.length})</Text>
      </View>
      {jobs.length === 0 ? (
        <Text style={styles.emptyState}>No jobs here yet.</Text>
      ) : (
        jobs.map((job) => (
          <JobCard key={job.id} job={job} onDelete={onDelete} />
        ))
      )}
    </View>
  );
};

const JobTrackerScreen = () => {
  const router = useRouter();
  const [jobs, setJobs] = useState<Job[]>([]);

  const handleDeleteJob = (id: string) => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setJobs((prev) => prev.filter((j) => j.id !== id));
  };

  // Mock data for demonstration
  React.useEffect(() => {
    const mockJobs: Job[] = [
      {
        id: "1",
        title: "Senior React Developer",
        company: "TechCorp",
        status: "Applied",
        createdAt: new Date(Date.now() - 86400000 * 2),
        jobType: "Full-time",
        location: "San Francisco, CA",
        notes: "Applied through LinkedIn",
      },
      {
        id: "2",
        title: "Frontend Engineer",
        company: "StartupXYZ",
        status: "Interviewing",
        createdAt: new Date(Date.now() - 86400000 * 5),
        jobType: "Full-time",
        location: "Remote",
      },
    ];
    setJobs(mockJobs);
  }, []);

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Job Tracker</Text>
        <Text style={styles.subHeader}>{jobs.length} jobs tracked</Text>
      </View>

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        {STATUS_OPTIONS.map((s) => (
          <StatusColumn
            key={s.title}
            status={s.title as StatusType}
            jobs={jobs.filter((j) => j.status === s.title)}
            onDelete={handleDeleteJob}
          />
        ))}
      </ScrollView>

      <Pressable
        onPress={() => router.push("/add-job" as any)}
        style={({ pressed }) => [
          styles.fab,
          { transform: [{ scale: pressed ? 0.95 : 1 }] },
        ]}
        accessibilityLabel="Add job"
      >
        <Ionicons name="add" size={30} color="white" />
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
  },
  headerContainer: {
    paddingTop: 60,
    paddingBottom: 20,
    backgroundColor: "#fff",
    borderBottomWidth: 1,
    borderBottomColor: "#e1e5e9",
    alignItems: "center",
  },
  header: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#1c1c1e",
  },
  subHeader: {
    fontSize: 16,
    color: "#6c757d",
    marginTop: 4,
  },
  scrollContent: {
    paddingHorizontal: 10,
    paddingVertical: 20,
  },
  column: {
    flex: 1,
    minWidth: 280,
    maxWidth: 340,
    marginHorizontal: 8,
  },
  columnHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
    paddingHorizontal: 8,
  },
  columnTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginLeft: 8,
    color: "#1c1c1e",
  },
  columnCount: {
    fontSize: 14,
    color: "#6c757d",
    marginLeft: 4,
  },
  emptyState: {
    color: "#6c757d",
    fontStyle: "italic",
    marginTop: 16,
    textAlign: "center",
    fontSize: 14,
  },
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderLeftWidth: 4,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 3,
  },
  cardTitle: {
    fontWeight: "600",
    fontSize: 16,
    color: "#1c1c1e",
    marginBottom: 4,
  },
  cardCompany: {
    fontSize: 14,
    color: "#3a3a3c",
    marginBottom: 2,
  },
  cardLocation: {
    fontSize: 12,
    color: "#6c757d",
    marginBottom: 4,
  },
  cardTime: {
    color: "#6c757d",
    fontSize: 12,
  },
  deleteBtn: {
    marginLeft: 12,
    padding: 4,
  },
  fab: {
    position: "absolute",
    bottom: 30,
    right: 30,
    backgroundColor: "#007AFF",
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    elevation: 8,
  },
});

export default JobTrackerScreen;
