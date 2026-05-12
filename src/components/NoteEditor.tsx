import {
  View,
  Text,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
} from "react-native";

import { useState } from "react";

export default function NoteEditor({
  theme,
  notes,
  setNotes,
  selectedNote,
  setIsEditorOpen,
}: any) {
  const isDark = theme === "dark";

  const [title, setTitle] = useState(
    selectedNote?.title || ""
  );

  const [content, setContent] = useState(
    selectedNote?.content || ""
  );

  function saveNote() {
    if (!title.trim()) return;

    if (selectedNote) {
      const updatedNotes = notes.map((note: any) =>
        note.id === selectedNote.id
          ? {
              ...note,
              title,
              content,
            }
          : note
      );

      setNotes(updatedNotes);
    } else {
      const newNote = {
        id: Date.now().toString(),
        title,
        content,
        date: "Today",
      };

      setNotes([newNote, ...notes]);
    }

    setIsEditorOpen(false);
  }

  return (
    <KeyboardAvoidingView
      behavior={
        Platform.OS === "ios"
          ? "padding"
          : undefined
      }
      style={[
        styles.container,
        {
          backgroundColor: isDark
            ? "#121212"
            : "#fff",
        },
      ]}
    >
      <Text
        style={[
          styles.heading,
          {
            color: isDark ? "#fff" : "#000",
          },
        ]}
      >
        {selectedNote
          ? "Edit Note"
          : "New Note"}
      </Text>

      <TextInput
        placeholder="Title"
        value={title}
        onChangeText={setTitle}
        style={[
          styles.input,
          {
            backgroundColor: isDark
              ? "#1f1f1f"
              : "#f2f2f2",
            color: isDark ? "#fff" : "#000",
          },
        ]}
      />

      <TextInput
        placeholder="Write note..."
        value={content}
        onChangeText={setContent}
        multiline
        textAlignVertical="top"
        style={[
          styles.textArea,
          {
            backgroundColor: isDark
              ? "#1f1f1f"
              : "#f2f2f2",
            color: isDark ? "#fff" : "#000",
          },
        ]}
      />

      <View style={styles.row}>
        <Pressable
          style={styles.button}
          onPress={() =>
            setIsEditorOpen(false)
          }
        >
          <Text style={styles.buttonText}>
            Back
          </Text>
        </Pressable>

        <Pressable
          style={styles.button}
          onPress={saveNote}
        >
          <Text style={styles.buttonText}>
            Save
          </Text>
        </Pressable>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 20,
  },

  input: {
    padding: 16,
    borderRadius: 14,
    marginBottom: 20,
    fontSize: 16,
  },

  textArea: {
    padding: 16,
    borderRadius: 14,
    height: 250,
    fontSize: 16,
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 20,
  },

  button: {
    backgroundColor: "#4a90e2",
    paddingVertical: 14,
    paddingHorizontal: 28,
    borderRadius: 14,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});