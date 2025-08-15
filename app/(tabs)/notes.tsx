import { View, Text, FlatList, TextInput, Pressable } from "react-native";
import React, { useState } from "react";
import { useRouter } from "expo-router";
import { Feather } from "@expo/vector-icons";

const Notes = () => {
  const router = useRouter();

  // Sample initial notes
  const [notes, setNotes] = useState([
    { id: "1", title: "First note", content: "This is the first note" },
    { id: "2", title: "Second note", content: "This is the second note" },
  ]);

  const [newNoteTitle, setNewNoteTitle] = useState("");
  const [newNoteContent, setNewNoteContent] = useState("");

  const addNote = () => {
    if (newNoteTitle.trim() === "" || newNoteContent.trim() === "") return;

    const newNote = {
      id: Math.random().toString(),
      title: newNoteTitle,
      content: newNoteContent,
    };
    setNotes((prevNotes) => [newNote, ...prevNotes]);
    setNewNoteTitle("");
    setNewNoteContent("");
  };

  return (
    <View style={{ flex: 1, padding: 20, backgroundColor: "#fff" }}>
      {/* Header */}
      <View
        style={{
          flexDirection: "row",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <Text style={{ fontSize: 28, fontWeight: "bold" }}>Notes</Text>
        <Pressable onPress={() => router.back()}>
          <Feather name="x" size={24} color="black" />
        </Pressable>
      </View>

      {/* Add New Note */}
      <View style={{ marginTop: 20, marginBottom: 20 }}>
        <TextInput
          placeholder="Title"
          value={newNoteTitle}
          onChangeText={setNewNoteTitle}
          style={{
            borderColor: "#ccc",
            borderWidth: 1,
            padding: 10,
            marginBottom: 10,
            borderRadius: 8,
          }}
        />
        <TextInput
          placeholder="Content"
          value={newNoteContent}
          onChangeText={setNewNoteContent}
          multiline
          numberOfLines={3}
          style={{
            borderColor: "#ccc",
            borderWidth: 1,
            padding: 10,
            marginBottom: 10,
            borderRadius: 8,
            textAlignVertical: "top",
          }}
        />
        <Pressable
          onPress={addNote}
          style={{
            backgroundColor: "#007bff",
            padding: 12,
            borderRadius: 8,
            alignItems: "center",
          }}
        >
          <Text style={{ color: "#fff", fontWeight: "bold" }}>Add Note</Text>
        </Pressable>
      </View>

      {/* Notes List */}
      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View
            style={{
              backgroundColor: "#f8f9fa",
              padding: 15,
              marginBottom: 10,
              borderRadius: 8,
            }}
          >
            <Text style={{ fontSize: 18, fontWeight: "bold" }}>
              {item.title}
            </Text>
            <Text style={{ marginTop: 5 }}>{item.content}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default Notes;
