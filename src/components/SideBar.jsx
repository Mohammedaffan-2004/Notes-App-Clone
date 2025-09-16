import React from "react";
import { MdLightbulbOutline } from "react-icons/md";
import { BsBell } from "react-icons/bs";
import { MdOutlineModeEditOutline } from "react-icons/md";
import { HiOutlineArchiveBoxArrowDown } from "react-icons/hi2";
import { GoTrash } from "react-icons/go";
import { NavLink } from "react-router-dom";

const SideBar = ({ isCollapsed }) => {
  const data = [
    {
      icon: <MdLightbulbOutline className="text-xl" />,
      name: "Notes",
      path: "/",
    },
    {
      icon: <BsBell className="text-xl" />,
      name: "Reminders",
      path: "/Remainders",
    },
    {
      icon: <MdOutlineModeEditOutline className="text-xl" />,
      name: "Edit Labels",
      path: "/Edit",
    },
    {
      icon: <HiOutlineArchiveBoxArrowDown className="text-xl" />,
      name: "Archive",
      path: "/Archive",
    },
    { icon: <GoTrash className="text-xl" />, name: "Trash", path: "/Trash" },
  ];

  return (
    <aside
      className={`h-screen bg-white shadow-md fixed top-0 left-0 pt-20 transition-all duration-300 ${
        isCollapsed ? "w-16" : "w-60"
      }`}
    >
      <nav className="flex flex-col">
        {data.map((elem, index) => (
          <NavLink
            key={index}
            to={elem.path}
            style={({ isActive }) => ({
              backgroundColor: isActive ? "#FEEFC3" : "",
              borderRadius: "9999px",
              color: isActive ? "#000" : "",
            })}
            className="flex items-center gap-4 w-full px-6 py-3 text-gray-700 hover:bg-zinc-200 rounded-r-full transition cursor-pointer"
          >
            <span>{elem.icon}</span>
            {!isCollapsed && <span>{elem.name}</span>}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
};

export default SideBar;
