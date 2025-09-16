import React from "react";
import NoteCard from "./NoteCard";

const NotesGrid = ({
  noteIds,
  setActiveNoteId,
  colorPickerOpenId,
  setColorPickerOpenId,
  collabOpenId,
  setCollabOpenId,
  menuOpenId,
  setMenuOpenId,
}) => {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,minmax(250px,1fr))] gap-4">
      {noteIds.map((id) => (
        <NoteCard
          key={id}
          noteId={id}
          setActiveNoteId={setActiveNoteId}
          colorPickerOpenId={colorPickerOpenId}
          setColorPickerOpenId={setColorPickerOpenId}
          collabOpenId={collabOpenId}
          setCollabOpenId={setCollabOpenId}
          menuOpenId={menuOpenId}
          setMenuOpenId={setMenuOpenId}
        />
      ))}
    </div>
  );
};

export default NotesGrid;
