import React, { useContext } from "react";
import { NotesContext } from "../context/NotesContext";
import { GoTrash } from "react-icons/go";
import { MdOutlineUnarchive } from "react-icons/md";
import { Tooltip } from "@mui/material";

const Archive = () => {
  const { notes, archiveNote, deleteNote } = useContext(NotesContext);

  const archivedNotes = notes.filter(
    (note) => note.isArchived && !note.isTrashed
  );

  return (
    <main className="p-6">
      {archivedNotes.length === 0 ? (
        <div className="text-center text-gray-500 mt-20">
          <h2 className="text-xl">No archived notes yet</h2>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {archivedNotes.map((note) => (
            <div
              key={note.id}
              className="bg-white shadow rounded p-4 relative"
              style={{ backgroundColor: note.color || "#fff" }}
            >
              <h4 className="font-semibold text-lg">{note.title}</h4>
              <p className="text-sm text-gray-600 mt-2">{note.content}</p>

              <div className="flex justify-center gap-5 items-center mt-4 text-gray-500 text-lg">
                <Tooltip title="Unarchive">
                  {" "}
                  <MdOutlineUnarchive
                    className="cursor-pointer text-xl hover:text-black"
                    onClick={() => archiveNote(note.id)}
                  />
                </Tooltip>
                <Tooltip title="Move to Trash">
                  {" "}
                  <GoTrash
                    className="cursor-pointer text-xl hover:text-red-500"
                    onClick={() => deleteNote(note.id)}
                  />
                </Tooltip>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default Archive;
