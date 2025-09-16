import { LuMenu } from "react-icons/lu";
import { Link } from "react-router-dom";
import { IoSearchOutline } from "react-icons/io5";
import { VscRefresh } from "react-icons/vsc";
import { BsViewStacked } from "react-icons/bs";
import { CiSettings } from "react-icons/ci";
import { GrApps } from "react-icons/gr";
import { RxAvatar } from "react-icons/rx";
import { Tooltip } from "@mui/material";

export default function Header({ toggleSidebar }) {
  return (
    <header className="bg-white px-4 md:px-6 py-2 shadow-md flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-3 flex-shrink-0">
        <Tooltip title="Main Menu">
          <button
            onClick={toggleSidebar}
            className="p-2 rounded-full hover:bg-gray-100 cursor-pointer"
          >
            <LuMenu className="text-xl" />
          </button>
        </Tooltip>

        <Tooltip title="Notes">
          <img
            className="h-10 w-10 cursor-pointer"
            src="/assets/Notes.png"
            alt="Logo"
          />
        </Tooltip>

        <Link className="hidden sm:inline text-xl font-medium text-zinc-500">
          Keep
        </Link>
      </div>

      <div className="flex flex-1 justify-center">
        <div className="flex items-center w-full max-w-md bg-gray-100 rounded-lg px-3 py-2">
          <IoSearchOutline className="text-gray-500 text-xl flex-shrink-0" />

          <input
            className="bg-transparent flex-grow outline-none text-gray-700 hidden md:block ml-2"
            type="text"
            placeholder="Search"
          />
        </div>
      </div>

      <div className="flex items-center gap-3 flex-shrink-0 text-gray-600 text-xl">
        <Tooltip title="Refresh">
          <button className="p-2 rounded-full hover:bg-gray-100 cursor-pointer">
            <VscRefresh />
          </button>
        </Tooltip>

        <Tooltip title="List view">
          <button className="p-2 rounded-full hover:bg-gray-100 cursor-pointer">
            <BsViewStacked />
          </button>
        </Tooltip>

        <Tooltip title="Settings">
          <button className="p-2 rounded-full hover:bg-gray-100 cursor-pointer">
            <CiSettings />
          </button>
        </Tooltip>

        <Tooltip title="Apps">
          <button className="p-2 rounded-full hover:bg-gray-100 cursor-pointer">
            <GrApps />
          </button>
        </Tooltip>

        <Tooltip title="Account">
          <button className="p-2 rounded-full hover:bg-gray-100 cursor-pointer">
            <RxAvatar />
          </button>
        </Tooltip>
      </div>
    </header>
  );
}
