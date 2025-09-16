import React, { useContext, useRef, useState, useEffect } from "react";
import { NotesContext } from "../context/NotesContext";
import { BsPin, BsBell, BsPinFill } from "react-icons/bs";
import { IoColorPaletteOutline } from "react-icons/io5";
import { RiContactsLine } from "react-icons/ri";
import { HiOutlineArchiveBoxArrowDown } from "react-icons/hi2";
import { GoTrash } from "react-icons/go";
import { MdMoreVert } from "react-icons/md";
import ColorPalette from "./ColorPalette";

const useOnClickOutside = (ref, handler) => {
  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) return;
      handler(event);
    };
    document.addEventListener("mousedown", listener);
    return () => document.removeEventListener("mousedown", listener);
  }, [ref, handler]);
};

const NoteCard = ({
  noteId,
  setActiveNoteId,

  setColorPickerOpenId,
  setCollabOpenId,
  setMenuOpenId,
}) => {
  const {
    notes: allNotes,
    pinNote,
    toggleReminder,
    archiveNote,
    deleteNote,
    changeColor,
  } = useContext(NotesContext);

  const note = allNotes.find((n) => n.id === noteId);
  const [color, setColor] = useState(note.color || "#ffffff");
  const [showPalette, setShowPalette] = useState(false);

  useEffect(() => {
    setColor(note.color || "#ffffff");
  }, [note.color]);

  const cardRef = useRef(null);

  useOnClickOutside(cardRef, () => {
    setColorPickerOpenId(null);
    setCollabOpenId(null);
    setMenuOpenId(null);
    setShowPalette(false);
  });

  return (
    <div
      ref={cardRef}
      className="relative group shadow hover:shadow-md transition rounded-xl p-4 mt-2 cursor-pointer border border-gray-200"
      style={{ backgroundColor: color }}
      onClick={() => setActiveNoteId(note.id)}
    >
      <button
        onClick={(e) => {
          e.stopPropagation();
          pinNote(note.id);
        }}
        className="absolute right-4 top-4 text-xl text-gray-600 hover:text-black cursor-pointer"
        title={note.pinned ? "Unpin" : "Pin"}
      >
        {note.pinned ? (
          <BsPinFill className="text-black hover:text-gray-700" />
        ) : (
          <BsPin className="hover:text-gray-500" />
        )}
      </button>

      {note.title && (
        <h4 className="font-semibold text-lg pr-8">{note.title}</h4>
      )}

      {note.content && (
        <p className="mt-2 text-[15px] whitespace-pre-wrap">{note.content}</p>
      )}

      <div className="mt-3 flex justify-center gap-5 opacity-0 group-hover:opacity-100 transition text-gray-600 text-lg">
        <IoColorPaletteOutline
          className="cursor-pointer"
          size={22}
          title="Change Color"
          onClick={(e) => {
            e.stopPropagation();
            setShowPalette(!showPalette);
          }}
        />
        <BsBell
          onClick={(e) => {
            e.stopPropagation();
            toggleReminder(note.id);
          }}
          className="cursor-pointer"
        />
        <RiContactsLine className="cursor-pointer" />
        <HiOutlineArchiveBoxArrowDown
          onClick={(e) => {
            e.stopPropagation();
            archiveNote(note.id);
          }}
          className="cursor-pointer"
        />
        <GoTrash
          onClick={(e) => {
            e.stopPropagation();
            deleteNote(note.id);
          }}
          className="cursor-pointer"
        />
        <MdMoreVert className="cursor-pointer" />
      </div>

      {showPalette && (
        <div
          className="absolute bottom-12 left-5 bg-white shadow-lg rounded-lg p-2 z-50"
          onClick={(e) => e.stopPropagation()}
        >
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
  );
};

export default NoteCard;
