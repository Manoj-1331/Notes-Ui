import {
  View,
  Text,
  FlatList,
  TextInput,
  Pressable,
  StyleSheet,
  Switch,
} from "react-native";

import { useState } from "react";

import NoteCard from "./NoteCard";

export default function NotesList({
  theme,
  notes,
  setSelectedNote,
  setIsEditorOpen,
}: any) {
  const isDark = theme === "dark";

  const [search, setSearch] = useState("");

  const filteredNotes = notes.filter((note: any) =>
    note.title
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  return (
    <View
      style={[
        styles.container,
        {
          backgroundColor: isDark
            ? "#121212"
            : "#fff",
        },
      ]}
    >
      <View style={styles.header}>
        <Text
          style={[
            styles.heading,
            {
              color: isDark ? "#fff" : "#000",
            },
          ]}
        >
          My Notes
        </Text>

        <Switch value={isDark} />
      </View>

      <TextInput
        placeholder="Search notes..."
        value={search}
        onChangeText={setSearch}
        style={[
          styles.searchInput,
          {
            backgroundColor: isDark
              ? "#1f1f1f"
              : "#f2f2f2",
            color: isDark ? "#fff" : "#000",
          },
        ]}
      />

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <NoteCard
            item={item}
            isDark={isDark}
            onPress={() => {
              setSelectedNote(item);
              setIsEditorOpen(true);
            }}
          />
        )}
      />

      <Pressable
        style={styles.button}
        onPress={() => {
          setSelectedNote(null);
          setIsEditorOpen(true);
        }}
      >
        <Text style={styles.buttonText}>
          + New Note
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },

  heading: {
    fontSize: 28,
    fontWeight: "bold",
  },

  searchInput: {
    padding: 14,
    borderRadius: 14,
    marginBottom: 20,
    fontSize: 16,
  },

  button: {
    backgroundColor: "#4a90e2",
    padding: 16,
    borderRadius: 14,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
  },
});