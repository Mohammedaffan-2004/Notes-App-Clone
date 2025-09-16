import React, { useContext } from "react";
import { NotesContext } from "../context/NotesContext";
import { GoTrash } from "react-icons/go";
import { MdDeleteForever } from "react-icons/md";
import { MdRestoreFromTrash } from "react-icons/md";
import { Tooltip } from "@mui/material";

const Trash = () => {
  const { notes, restoreNote, deleteForever } = useContext(NotesContext);

  const trashedNotes = notes.filter((note) => note.isTrashed);

  return (
    <main className="p-6">
      {trashedNotes.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20 text-center text-gray-600">
          <GoTrash className="text-4xl mb-4" />
          <h3 className="text-2xl">No notes in Trash</h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {trashedNotes.map((note) => (
            <div
              key={note.id}
              className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition relative"
              style={{ backgroundColor: note.color || "#fff" }}
            >
              <h4 className="font-semibold text-xl">{note.title}</h4>
              <p className="text-sm text-gray-700 mt-1">{note.content}</p>

              <div className="flex justify-center gap-5 items-center mt-4 text-gray-500 text-lg">
                <Tooltip title="Restore">
                  {" "}
                  <button
                    onClick={() => restoreNote(note.id)}
                    className="hover:text-green-600 cursor-pointer"
                  >
                    <MdRestoreFromTrash className="text-xl" />
                  </button>
                </Tooltip>
                <Tooltip title="Delete Forever">
                  {" "}
                  <button
                    onClick={() => deleteForever(note.id)}
                    className="hover:text-red-600 cursor-pointer"
                  >
                    <MdDeleteForever className="text-xl" />
                  </button>
                </Tooltip>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default Trash;
