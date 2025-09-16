import React, { useContext, useState } from "react";
import { NotesContext } from "../context/NotesContext";
import { MdCheck, MdDelete } from "react-icons/md";
import { useNavigate } from "react-router-dom";

const Edit = () => {
  const { labels, addLabel, deleteLabel } = useContext(NotesContext);
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const handleAdd = () => {
    if (input.trim() !== "") {
      addLabel(input.trim());
      setInput("");
    }
  };

  return (
    <main className="p-6 bg-gray-50 h-[60vh] mt-50">
      <div className="bg-white shadow-md rounded-md max-w-xl mx-auto p-6">
        <div className="border-b pb-2 mb-4">
          <h2 className="text-lg font-medium">Edit labels</h2>
        </div>

        <div className="flex items-center gap-3 mb-4">
          <input
            type="text"
            placeholder="Create new label"
            className="flex-1 border-b outline-none text-sm"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button onClick={handleAdd}>
            <MdCheck className="text-gray-600 text-xl cursor-pointer" />
          </button>
        </div>

        <div className="max-h-40 overflow-y-auto mb-4">
          {labels.length === 0 ? (
            <p className="text-sm text-gray-400 text-center">
              No labels created yet
            </p>
          ) : (
            labels.map((label, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 px-2 hover:bg-gray-100 rounded"
              >
                <span className="text-sm">{label}</span>
                <MdDelete
                  onClick={() => deleteLabel(label)}
                  className="text-gray-500 hover:text-red-500 cursor-pointer"
                />
              </div>
            ))
          )}
        </div>

        <div className="text-right">
          <button
            onClick={() => navigate(-1)}
            className="text-sm text-gray-700 hover:underline"
          >
            Done
          </button>
        </div>
      </div>
    </main>
  );
};

export default Edit;
