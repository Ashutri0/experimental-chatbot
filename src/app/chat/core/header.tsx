"use client";
import { BsFillPatchQuestionFill } from "react-icons/bs";
import { CgMenuRightAlt } from "react-icons/cg";
import { FaEarlybirds } from "react-icons/fa";

export default function HeaderSection({
  setOpen,
}: {
  setOpen: (value: boolean) => void;
}) {
  

  return (
    <div className="flex items-center justify-between p-4 md:py-4 md:px-8 border-b border-slate-700/50 bg-slate-900/30 backdrop-blur-sm">
      <button
        id="menu-btn"
        onClick={() => setOpen(true)}
        className="md:hidden text-slate-400 hover:text-white"
      >
        <CgMenuRightAlt size={24} />
      </button>

      <h1 className="text-base md:text-lg font-semibold text-slate-200 ml-2 md:ml-0">
        Modern UI/UX Design Trends
      </h1>

      <div className="flex items-center gap-4">
        <button className="text-slate-400 hover:text-white transition-colors hover:cursor-pointer">
          <BsFillPatchQuestionFill size={24} />
        </button>
        <div className="p-1.5 md:p-2 rounded-full border-2 border-slate-500 hover:bg-slate-700 hover:cursor-pointer">
          <FaEarlybirds size={24} />
        </div>
      </div>
    </div>
  );
}
