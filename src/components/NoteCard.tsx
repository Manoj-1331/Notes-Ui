import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from "react-native";

export default function NoteCard({
  item,
  isDark,
  onPress,
}: any) {
  return (
    <Pressable
      onPress={onPress}
      style={[
        styles.card,
        {
          backgroundColor: isDark
            ? "#1f1f1f"
            : "#f3f3f3",
        },
      ]}
    >
      <Text
        style={[
          styles.title,
          {
            color: isDark ? "#fff" : "#000",
          },
        ]}
      >
        {item.title}
      </Text>

      <Text
        style={[
          styles.content,
          {
            color: isDark ? "#ccc" : "#555",
          },
        ]}
      >
        {item.content}
      </Text>

      <Text style={styles.date}>
        {item.date}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 16,
    borderRadius: 16,
    marginBottom: 14,
  },

  title: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: 6,
  },

  content: {
    fontSize: 14,
    marginBottom: 10,
  },

  date: {
    color: "#777",
    fontSize: 12,
  },
});