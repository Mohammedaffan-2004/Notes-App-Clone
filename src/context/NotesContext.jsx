import React, { createContext, useState, useEffect } from "react";

export const NotesContext = createContext(null);

export const NotesProvider = ({ children }) => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem("notes");
    return saved ? JSON.parse(saved) : [];
  });

  const [labels, setLabels] = useState(() => {
    const saved = localStorage.getItem("labels");
    return saved ? JSON.parse(saved) : [];
  });

  const updateNote = (id, updatedFields) => {
    setNotes((prevNotes) =>
      prevNotes.map((n) => (n.id === id ? { ...n, ...updatedFields } : n))
    );
  };

  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  useEffect(() => {
    localStorage.setItem("labels", JSON.stringify(labels));
  }, [labels]);

  const addNote = (title, content, color = "#fff") => {
    const newNote = {
      id: Date.now(),
      title,
      content,
      color,
      pinned: false,
      isArchived: false,
      isTrashed: false,
      reminder: null,
      collaborators: [],
      createdAt: new Date().toISOString(),
    };
    setNotes((prev) => [newNote, ...prev]);
  };

  const deleteNote = (id) => {
    updateNote(id, { isTrashed: true });
  };

  const archiveNote = (id) => {
    const note = notes.find((n) => n.id === id);
    if (note) updateNote(id, { isArchived: !note.isArchived });
  };

  const pinNote = (id) => {
    const note = notes.find((n) => n.id === id);
    if (note) updateNote(id, { pinned: !note.pinned });
  };

  const toggleReminder = (id) => {
    const note = notes.find((n) => n.id === id);
    if (note) {
      updateNote(id, {
        reminder: note.reminder ? null : new Date().toISOString(),
      });
    }
  };

  const addCollaborator = (id, email) => {
    const note = notes.find((n) => n.id === id);
    if (note) {
      updateNote(id, { collaborators: [...note.collaborators, email] });
    }
  };

  const restoreNote = (id) => {
    updateNote(id, { isTrashed: false });
  };

  const deleteForever = (id) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  const addLabel = (label) => {
    if (!labels.includes(label)) {
      setLabels([...labels, label]);
    }
  };

  const deleteLabel = (label) => {
    setLabels(labels.filter((l) => l !== label));
  };

  return (
    <NotesContext.Provider
      value={{
        notes,
        addNote,
        deleteNote,
        archiveNote,
        pinNote,
        toggleReminder,
        addCollaborator,
        labels,
        addLabel,
        deleteLabel,
        restoreNote,
        deleteForever,
        updateNote,
      }}
    >
      {children}
    </NotesContext.Provider>
  );
};
