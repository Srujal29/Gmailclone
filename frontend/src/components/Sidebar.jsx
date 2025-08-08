import React from "react";
import { IoMdStar } from "react-icons/io";
import { LuPencil } from "react-icons/lu";
import {  MdOutlineDrafts, MdOutlineForwardToInbox, MdOutlineKeyboardArrowDown, MdOutlineWatchLater } from "react-icons/md";
import { TbSend2 } from "react-icons/tb";
import { useDispatch } from "react-redux";
import { setOpen } from "../redux/appSlice";

const sidebarItems = [
  {
    icon: <MdOutlineForwardToInbox size={'24px'} />,
    text: "Inbox",
  },
  {
    icon: <IoMdStar size={'24px'} />,
    text: "Starred",
  },
  {
    icon: <MdOutlineWatchLater size={'24px'} />,
    text: "Snoozed",
  },
  {
    icon: <TbSend2 size={'24px'} />,
    text: "Sent",
  },
  {
    icon: <MdOutlineDrafts size={'24px'} />,
    text: "Drafts",
  },
  {
    icon: <MdOutlineKeyboardArrowDown size={'24px'} />,
    text: "More",
  },
];

const Sidebar = () => {
  const dispatch = useDispatch()
  return (
    <div className="w-[15%]">
      <div className="p-3">
        <button onClick={() =>dispatch(setOpen(true))}className="flex items-center gap-2 bg-[#C2E7FF] p-4 rounded-xl hover:shadow-md">
          <LuPencil />
          Compose
        </button>
      </div>
      <div className="text-gray-700">
        {sidebarItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center pl-6 py-1 rounded-r-full gap-4 my-2 cursor-pointer hover:bg-gray-200"
          >
            {item.icon}
            <p className="text-gray-700">{item.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
