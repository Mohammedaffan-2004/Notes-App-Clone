import React, { useContext, useState, useEffect } from "react";
import { NotesContext } from "../context/NotesContext";
import NoteModal from "./NoteModal";
import NoteInput from "./NoteInput";
import NotesGrid from "./NoteGrid";

const Notes = () => {
  const { notes: allNotes, addNote } = useContext(NotesContext);

  const [activeNoteId, setActiveNoteId] = useState(null);
  const [colorPickerOpenId, setColorPickerOpenId] = useState(null);
  const [collabOpenId, setCollabOpenId] = useState(null);
  const [menuOpenId, setMenuOpenId] = useState(null);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") {
        setActiveNoteId(null);
        setColorPickerOpenId(null);
        setCollabOpenId(null);
        setMenuOpenId(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const pinnedNotes = allNotes.filter(
    (n) => n.pinned && !n.isArchived && !n.isTrashed
  );
  const otherNotes = allNotes.filter(
    (n) => !n.pinned && !n.isArchived && !n.isTrashed
  );

  const activeNote = allNotes.find((n) => n.id === activeNoteId) || null;

  return (
    <main className="mx-4 sm:mx-6 md:mx-10 p-4 sm:p-6 bg-gray-50 min-h-[94vh]">
      <NoteInput addNote={addNote} />
      {pinnedNotes.length > 0 && (
        <section className="mt-8">
          <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-3">
            Pinned
          </h3>
          <NotesGrid
            noteIds={pinnedNotes.map((n) => n.id)}
            setActiveNoteId={setActiveNoteId}
            colorPickerOpenId={colorPickerOpenId}
            setColorPickerOpenId={setColorPickerOpenId}
            collabOpenId={collabOpenId}
            setCollabOpenId={setCollabOpenId}
            menuOpenId={menuOpenId}
            setMenuOpenId={setMenuOpenId}
          />
        </section>
      )}

      {otherNotes.length > 0 && (
        <section className="mt-8">
          {pinnedNotes.length > 0 && (
            <h3 className="text-xs uppercase tracking-wider text-gray-500 mb-3">
              Others
            </h3>
          )}
          <NotesGrid
            noteIds={otherNotes.map((n) => n.id)}
            setActiveNoteId={setActiveNoteId}
            colorPickerOpenId={colorPickerOpenId}
            setColorPickerOpenId={setColorPickerOpenId}
            collabOpenId={collabOpenId}
            setCollabOpenId={setCollabOpenId}
            menuOpenId={menuOpenId}
            setMenuOpenId={setMenuOpenId}
          />
        </section>
      )}

      {activeNote && (
        <NoteModal note={activeNote} onClose={() => setActiveNoteId(null)} />
      )}
    </main>
  );
};

export default Notes;
