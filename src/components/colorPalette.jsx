import React from "react";

const colors = [
  "#ffffff",
  "#f28b82", // Red
  "#fbbc04", // Orange
  "#fff475", // Yellow
  "#ccff90", // Green
  "#a7ffeb", // Teal
  "#aecbfa", // Blue
  "#d7aefb", // Purple
  "#fdcfe8", // Pink
  "#e6c9a8", // Brownss
  "#e8eaed", // Gray
];

const ColorPalette = ({ selected, onSelect }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {colors.map((c) => (
        <div
          key={c}
          onClick={() => onSelect(c)}
          className={`w-7 h-7 rounded-full cursor-pointer border hover:scale-110 transition ${
            selected === c ? "ring-2 ring-black" : ""
          }`}
          style={{ backgroundColor: c }}
        />
      ))}
    </div>
  );
};

export default ColorPalette;
