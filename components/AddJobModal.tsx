import { IconSymbol } from "@/components/ui/IconSymbol";
import { Colors } from "@/constants/Colors";
import { useColorScheme } from "@/hooks/useColorScheme";
import React, { useEffect, useState } from "react";
import {
  Alert,
  Animated,
  Modal,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";

interface AddJobModalProps {
  visible: boolean;
  onClose: () => void;
  onSubmit: (jobData: any) => void;
}

export default function AddJobModal({
  visible,
  onClose,
  onSubmit,
}: AddJobModalProps) {
  const colorScheme = useColorScheme();
  const colors = Colors[colorScheme ?? "light"];
  const [loading, setLoading] = useState(false);

  // Form state
  const [jobTitle, setJobTitle] = useState("");
  const [company, setCompany] = useState("");
  const [jobLink, setJobLink] = useState("");
  const [deadline, setDeadline] = useState("");
  const [status, setStatus] = useState("Applied");
  const [notes, setNotes] = useState("");

  // Animation values
  const slideAnim = React.useRef(new Animated.Value(400));
  const fadeAnim = React.useRef(new Animated.Value(0));

  useEffect(() => {
    if (visible) {
      Animated.parallel([
        Animated.timing(slideAnim.current, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim.current, {
          toValue: 1,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    } else {
      Animated.parallel([
        Animated.timing(slideAnim.current, {
          toValue: 400,
          duration: 300,
          useNativeDriver: true,
        }),
        Animated.timing(fadeAnim.current, {
          toValue: 0,
          duration: 300,
          useNativeDriver: true,
        }),
      ]).start();
    }
  }, [visible]);

  const handleSubmit = async () => {
    if (!jobTitle || !company) {
      // Show error
      return;
    }

    setLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000));

    const jobData = {
      title: jobTitle,
      company,
      link: jobLink,
      deadline,
      status,
      notes,
      createdAt: new Date().toISOString(),
    };

    onSubmit(jobData);

    // Show success notification
    Alert.alert(
      "Job Added Successfully! 📝",
      `${jobTitle} at ${company} has been added to your tracker.`,
      [
        {
          text: "Great!",
          onPress: () => handleClose(),
        },
      ],
      { cancelable: false }
    );
  };

  const handleClose = () => {
    setJobTitle("");
    setCompany("");
    setJobLink("");
    setDeadline("");
    setStatus("Applied");
    setNotes("");
    setLoading(false);
    onClose();
  };

  const statusOptions = ["Applied", "Interviewing", "Offer", "Rejected"];

  const InputField = ({
    label,
    value,
    onChangeText,
    placeholder,
    multiline = false,
  }: any) => (
    <View style={styles.inputContainer}>
      <Text style={[styles.inputLabel, { color: colors.text }]}>{label}</Text>
      <TextInput
        style={[
          styles.textInput,
          {
            backgroundColor: colors.card,
            color: colors.text,
            borderColor: colors.shadow,
            minHeight: multiline ? 80 : 48,
          },
          multiline && { textAlignVertical: "top" },
        ]}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={colors.text + "60"}
        multiline={multiline}
      />
    </View>
  );

  const FileUploadButton = ({ title, icon }: any) => (
    <TouchableOpacity
      style={[
        styles.fileButton,
        { backgroundColor: colors.card, borderColor: colors.shadow },
      ]}
    >
      <IconSymbol name={icon} size={20} color={colors.primary} />
      <Text style={[styles.fileButtonText, { color: colors.text }]}>
        {title}
      </Text>
    </TouchableOpacity>
  );

  return (
    <Modal
      visible={visible}
      transparent
      animationType="none"
      onRequestClose={handleClose}
    >
      <Animated.View
        style={[
          styles.overlay,
          { backgroundColor: "rgba(0, 0, 0, 0.5)" },
          {
            opacity: fadeAnim.current,
            transform: [{ translateY: slideAnim.current }],
          },
        ]}
      >
        <Animated.View
          style={[
            styles.modal,
            { backgroundColor: colors.background },
            { transform: [{ translateY: slideAnim.current }] },
          ]}
        >
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={handleClose}>
              <IconSymbol name="xmark" size={24} color={colors.text} />
            </TouchableOpacity>
            <Text style={[styles.headerTitle, { color: colors.text }]}>
              Add New Job
            </Text>
            <View style={{ width: 24 }} />
          </View>

          <ScrollView
            style={styles.content}
            showsVerticalScrollIndicator={false}
          >
            {/* Job Details */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Job Details
              </Text>

              <InputField
                label="Job Title *"
                value={jobTitle}
                onChangeText={setJobTitle}
                placeholder="e.g. Senior React Developer"
              />

              <InputField
                label="Company *"
                value={company}
                onChangeText={setCompany}
                placeholder="e.g. Google"
              />

              <InputField
                label="Job Link"
                value={jobLink}
                onChangeText={setJobLink}
                placeholder="https://..."
              />

              <InputField
                label="Application Deadline"
                value={deadline}
                onChangeText={setDeadline}
                placeholder="MM/DD/YYYY"
              />
            </View>

            {/* Status */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Status
              </Text>
              <View style={styles.statusContainer}>
                {statusOptions.map((option) => (
                  <TouchableOpacity
                    key={option}
                    style={[
                      styles.statusButton,
                      {
                        backgroundColor:
                          status === option ? colors.primary : colors.card,
                        borderColor: colors.shadow,
                      },
                    ]}
                    onPress={() => setStatus(option)}
                  >
                    <Text
                      style={[
                        styles.statusButtonText,
                        { color: status === option ? "#FFFFFF" : colors.text },
                      ]}
                    >
                      {option}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            </View>

            {/* Files */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Attachments
              </Text>
              <View style={styles.fileContainer}>
                <FileUploadButton title="Upload Resume" icon="doc.text" />
                <FileUploadButton
                  title="Upload Cover Letter"
                  icon="doc.richtext"
                />
              </View>
            </View>

            {/* Notes */}
            <View style={styles.section}>
              <Text style={[styles.sectionTitle, { color: colors.text }]}>
                Notes
              </Text>
              <InputField
                label="Additional Notes"
                value={notes}
                onChangeText={setNotes}
                placeholder="Add any notes about this application..."
                multiline
              />
            </View>
          </ScrollView>

          {/* Footer */}
          <View style={styles.footer}>
            <TouchableOpacity
              style={[styles.cancelButton, { borderColor: colors.shadow }]}
              onPress={handleClose}
            >
              <Text style={[styles.cancelButtonText, { color: colors.text }]}>
                Cancel
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.submitButton,
                { backgroundColor: loading ? colors.shadow : colors.primary },
              ]}
              onPress={handleSubmit}
              disabled={loading}
            >
              {loading ? (
                <View style={styles.loadingContainer}>
                  <IconSymbol
                    name="arrow.clockwise"
                    size={20}
                    color="#FFFFFF"
                  />
                  <Text style={styles.submitButtonText}>Adding...</Text>
                </View>
              ) : (
                <Text style={styles.submitButtonText}>Add Job</Text>
              )}
            </TouchableOpacity>
          </View>
        </Animated.View>
      </Animated.View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
  },
  modal: {
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "90%",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E0E0E0",
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: "600",
  },
  content: {
    paddingHorizontal: 20,
  },
  section: {
    marginVertical: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
  },
  inputContainer: {
    marginBottom: 16,
  },
  inputLabel: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 8,
  },
  textInput: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    fontSize: 16,
  },
  statusContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  statusButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
  },
  statusButtonText: {
    fontSize: 14,
    fontWeight: "500",
  },
  fileContainer: {
    gap: 12,
  },
  fileButton: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: "dashed",
    gap: 8,
  },
  fileButtonText: {
    fontSize: 14,
    fontWeight: "500",
  },
  footer: {
    flexDirection: "row",
    paddingHorizontal: 20,
    paddingVertical: 16,
    gap: 12,
    borderTopWidth: 1,
    borderTopColor: "#E0E0E0",
  },
  cancelButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
  },
  cancelButtonText: {
    fontSize: 16,
    fontWeight: "600",
  },
  submitButton: {
    flex: 2,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  submitButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  loadingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
});
