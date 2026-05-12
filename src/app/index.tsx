import { useColorScheme } from "react-native";
import { useState } from "react";


import NotesList from "../components/Noteslist"
import NoteEditor from "../components/NoteEditor";

export default function Index() {
  const theme = useColorScheme();

  const [notes, setNotes] = useState([
    {
      id: "1",
      title: "Meeting Notes",
      content: "Discuss UI improvements",
      date: "12 May",
    },
  ]);

  const [selectedNote, setSelectedNote] =
    useState<any>(null);

  const [isEditorOpen, setIsEditorOpen] =
    useState(false);

  return isEditorOpen ? (
    <NoteEditor
      theme={theme}
      notes={notes}
      setNotes={setNotes}
      selectedNote={selectedNote}
      setSelectedNote={setSelectedNote}
      setIsEditorOpen={setIsEditorOpen}
    />
  ) : (
    <NotesList
      theme={theme}
      notes={notes}
      setSelectedNote={setSelectedNote}
      setIsEditorOpen={setIsEditorOpen}
    />
  );
}