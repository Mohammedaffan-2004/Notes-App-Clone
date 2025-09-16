import React, { useState, useContext, useEffect, useRef } from "react";
import { NotesContext } from "../context/NotesContext";
import ColorPalette from "./ColorPalette";
import { BsPin, BsBell } from "react-icons/bs";
import { IoColorPaletteOutline } from "react-icons/io5";
import { HiOutlineArchiveBoxArrowDown } from "react-icons/hi2";
import { GoTrash } from "react-icons/go";

const NoteModal = ({ note, onClose }) => {
  const {
    pinNote,
    archiveNote,
    deleteNote,
    toggleReminder,
    changeColor,
    updateNote,
  } = useContext(NotesContext);

  const [title, setTitle] = useState(note.title || "");
  const [content, setContent] = useState(note.content || "");
  const [color, setColor] = useState(note.color || "#fff");
  const [showPalette, setShowPalette] = useState(false);

  const modalRef = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (modalRef.current && !modalRef.current.contains(e.target)) {
        saveAndClose();
      }
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
    setColor(note.color || "#fff");
  }, [note]);

  const saveAndClose = () => {
    updateNote(note.id, { title, content, color });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center pointer-events-none">
      <div
        ref={modalRef}
        className="pointer-events-auto bg-white rounded-xl shadow-2xl p-5 relative"
        style={{
          backgroundColor: color,
          width: "550px",
          maxWidth: "95%",
        }}
      >
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Title"
          className="w-full text-lg font-semibold mb-3 outline-none bg-transparent"
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            pinNote(note.id);
          }}
          className="absolute right-5 top-5 text-xl text-gray-600 hover:text-black cursor-pointer "
          title={note.pinned ? "Unpin" : "Pin"}
        >
          {note.pinned ? (
            <BsPinFill className="text-black hover:text-gray-700" />
          ) : (
            <BsPin className="hover:text-gray-500" />
          )}
        </button>
        <textarea
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Take a note..."
          className="w-full resize-none outline-none bg-transparent text-gray-800"
        />

        <div className="flex items-center justify-between mt-4 text-gray-600 relative">
          <div className="flex gap-4 items-center">
            <IoColorPaletteOutline
              className="cursor-pointer"
              size={22}
              title="Change Color"
              onClick={() => setShowPalette(!showPalette)}
            />
            <BsBell
              className="cursor-pointer"
              size={22}
              onClick={() => toggleReminder(note.id)}
              title="Reminder"
            />

            <HiOutlineArchiveBoxArrowDown
              className="cursor-pointer"
              size={22}
              onClick={() => {
                archiveNote(note.id);
                saveAndClose();
              }}
              title="Archive"
            />
            <GoTrash
              className="cursor-pointer"
              size={22}
              onClick={() => {
                deleteNote(note.id);
                saveAndClose();
              }}
              title="Delete"
            />
          </div>

          <button
            onClick={saveAndClose}
            className="px-4 py-1 bg-gray-200 rounded-lg hover:bg-gray-300"
          >
            Close
          </button>

          {showPalette && (
            <div className="absolute bottom-12 left-5 bg-white shadow-lg rounded-lg p-2 z-50">
              <ColorPalette
                selected={color}
                onSelect={(c) => {
                  setColor(c);
                  changeColor(note.id, c);
                  setShowPalette(false);
                }}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NoteModal;
