import React, { useContext } from "react";
import { NotesContext } from "../context/NotesContext";
import { BsBell } from "react-icons/bs";

const Reminders = () => {
  const { notes } = useContext(NotesContext);
  const reminderNotes = notes.filter(
    (note) => note.isReminder && !note.isTrashed
  );

  return (
    <main className="mx-30 flex-1 p-6 bg-gray-50 h-[94vh]">
      {reminderNotes.length === 0 ? (
        <div className="flex flex-col items-center justify-center mt-20 text-center text-gray-600">
          <BsBell className="text-4xl mb-4" />
          <h3 className="text-2xl">
            Notes with upcoming reminders appear here
          </h3>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 mt-6">
          {reminderNotes.map((note) => (
            <div
              key={note.id}
              className="bg-white shadow rounded-lg p-4 hover:shadow-lg transition relative"
            >
              <h4 className="font-semibold text-xl">{note.title}</h4>
              <p className="text-sm text-gray-700 mt-1">{note.content}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
};

export default Reminders;
