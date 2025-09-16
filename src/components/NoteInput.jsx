import React, { useState } from "react";
import { IoIosCheckboxOutline } from "react-icons/io";
import {
  HiMiniPaintBrush,
  HiOutlineArchiveBoxArrowDown,
} from "react-icons/hi2";
import {
  MdOutlineImage,
  MdOutlineFormatColorText,
  MdMoreVert,
} from "react-icons/md";
import { BsBell } from "react-icons/bs";
import { IoColorPaletteOutline } from "react-icons/io5";
import { RiContactsLine } from "react-icons/ri";
import { Tooltip } from "@mui/material";

const NoteInput = ({ addNote }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [isExpanded, setIsExpanded] = useState(false);

  const handleAddNote = () => {
    if (title.trim() === "" && content.trim() === "") {
      setIsExpanded(false);
      return;
    }
    addNote(title, content);
    setTitle("");
    setContent("");
    setIsExpanded(false);
  };

  return (
    <div className="bg-white shadow-md rounded-2xl px-5 py-3 max-w-2xl mx-auto">
      {!isExpanded ? (
        <div
          onClick={() => setIsExpanded(true)}
          className="flex items-center justify-between cursor-text"
        >
          <input
            type="text"
            placeholder="Take a note..."
            className="flex-grow outline-none text-gray-700 bg-transparent text-base"
            readOnly
          />
          <div className="flex items-center space-x-4 text-gray-500 ml-4">
            <Tooltip title="New List">
              <IoIosCheckboxOutline className="cursor-pointer text-xl" />
            </Tooltip>
            <Tooltip title="New Drawing">
              <HiMiniPaintBrush className="cursor-pointer text-xl" />
            </Tooltip>
            <Tooltip title="New Image Note">
              <MdOutlineImage className="cursor-pointer text-xl" />
            </Tooltip>
          </div>
        </div>
      ) : (
        <>
          <input
            type="text"
            placeholder="Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full outline-none text-lg font-medium mb-1"
          />
          <textarea
            placeholder="Take a note..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="w-full outline-none resize-none text-gray-800 mb-2"
            rows="3"
          />
          <div className="flex justify-between items-center mt-2">
            <div className="flex gap-5 text-gray-500 text-xl">
              <MdOutlineFormatColorText className="cursor-pointer" />
              <IoColorPaletteOutline className="cursor-pointer" />
              <BsBell className="cursor-pointer" />
              <RiContactsLine className="cursor-pointer" />
              <MdOutlineImage className="cursor-pointer" />
              <HiOutlineArchiveBoxArrowDown className="cursor-pointer" />
              <MdMoreVert className="cursor-pointer" />
            </div>
            <button
              onClick={handleAddNote}
              className="bg-zinc-100 hover:bg-zinc-200 px-4 py-1 rounded-lg font-medium"
            >
              Close
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default NoteInput;
