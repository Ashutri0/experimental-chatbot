"use client";
import React, { useState } from "react";
import Link from "next/link";
import { AiOutlineMessage } from "react-icons/ai";
import { GiAnimalSkull } from "react-icons/gi";
import {
  MdFiberNew,
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
} from "react-icons/md";
import { PiSignOutBold } from "react-icons/pi";
import { RiListSettingsFill } from "react-icons/ri";
import { IoClose } from "react-icons/io5";

export default function AsideSection({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: (value: boolean) => void;
}) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      id="sidebar"
      className={`bg-slate-800/50 backdrop-blur-lg ${
        collapsed ? "w-20" : "w-64"
      } flex flex-shrink-0 flex-col p-4 border-r border-slate-700 fixed md:static inset-y-0 left-0 z-20 transform
      ${open ? "translate-x-0" : "-translate-x-full"}
      md:translate-x-0 transition-all duration-300 ease-in-out`}
    >
      <div className="flex justify-center items-center mb-6 relative">
        <Link href="/">
        <div className="flex items-center gap-2">
          <GiAnimalSkull size={28} />
          {!collapsed && (
            <span className="text-base md:text-xl font-bold text-slate-100 sidebar-text">
              Experimental GPT
            </span>
          )}
        </div>
        </Link>
        <button
          id="close-sidebar-btn"
          onClick={() => setOpen(false)}
          className="md:hidden w-fit absolute top-0 -right-4 p-1 rounded-sm text-slate-400 bg-slate-800 hover:bg-slate-700 hover:text-white"
        >
          <IoClose size={24} />
        </button>
      </div>

      <button
        id="new-chat-btn"
        className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-1.5 px-1 rounded-lg transition-colors duration-200 mb-6"
      >
        <MdFiberNew size={24} />
        {!collapsed && <span className="sidebar-text">New Chat</span>}
      </button>

      <div className="flex-grow overflow-y-auto custom-scrollbar">
        {!collapsed && (
          <h2 className="text-sm font-semibold text-slate-400 mb-2 sidebar-text">
            Chat History
          </h2>
        )}
        <nav id="chat-history-nav" className="flex flex-col gap-1">
          {["Chat Z", "Chat Y", "Chat X", "Chat W"].map((chat, idx) => (
            <Link
              key={idx}
              href={`#${chat.toLowerCase().replace(" ", "-")}`}
              className="flex items-center gap-3 p-2 rounded-md text-sm text-slate-400 hover:bg-slate-700/50 hover:text-white transition-colors duration-200"
            >
              <AiOutlineMessage size={24} />
              {!collapsed && (
                <span className="truncate sidebar-text">{chat}</span>
              )}
            </Link>
          ))}
        </nav>
      </div>

      <div className="mt-auto border-t border-slate-700 pt-4">
        <nav className="flex flex-col gap-1">
          <a
            href="#Setting"
            className="flex items-center gap-3 p-2 rounded-md text-sm text-slate-400 hover:bg-slate-700/50 hover:text-white transition-colors duration-200"
          >
            <RiListSettingsFill size={24} />
            {!collapsed && <span className="sidebar-text">Settings</span>}
          </a>
          <a
            href="#logout"
            className="flex items-center gap-3 p-2 rounded-md text-sm text-slate-400 hover:bg-slate-700/50 hover:text-white transition-colors duration-200"
          >
            <PiSignOutBold size={24} />
            {!collapsed && <span className="sidebar-text">Log out</span>}
          </a>
        </nav>

        <div className="mt-2 flex justify-end absolute bottom-2 right-4">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden border border-slate-700 -mr-9 md:block p-1.5 rounded-md text-slate-400 bg-slate-800 hover:bg-slate-700 hover:text-white transition-colors"
          >
            {collapsed ? (
              <MdKeyboardDoubleArrowRight size={24} />
            ) : (
              <MdKeyboardDoubleArrowLeft size={24} />
            )}
          </button>
        </div>
      </div>
    </aside>
  );
}
