import React from "react";
import { IoMdArrowBack, IoMdMore } from "react-icons/io";
import { useNavigate, useParams } from "react-router-dom";
import { BiArchiveIn } from "react-icons/bi";
import {
  MdDeleteOutline,
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdOutlineAddTask,
  MdOutlineDriveFileMove,
  MdOutlineMarkEmailRead,
  MdOutlineReport,
  MdOutlineWatchLater,
} from "react-icons/md";
import { useSelector, useDispatch } from "react-redux";
import axios from "axios";
import { setEmails } from "../redux/appSlice";

const Email = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { selectedEmail, emails } = useSelector(store => store.app);
  const params = useParams();

  const deleteHandler = async () => {
    const confirmDelete = window.confirm("Are you sure you want to delete this email?");
    if (!confirmDelete) return;

    try {
      const res = await axios.delete(`http://localhost:8080/api/v1/email/${params.id}`, {
        withCredentials: true,
      });

      console.log("Deleted:", res.data);

      // ✅ Optionally update emails in Redux
      const updatedEmails = emails.filter(email => email._id !== params.id);
      dispatch(setEmails(updatedEmails));

      // ✅ Navigate back to inbox
      navigate("/");
    } catch (error) {
      console.error("Delete failed:", error.response?.data || error.message);
      alert("Failed to delete email. See console for details.");
    }
  };

  if (!selectedEmail) {
    return <div className="p-4 text-center text-gray-500">Email not found or not selected.</div>;
  }

  return (
    <div className="flex-1 bg-white rounded-xl mx-5">
      <div className="flex items-center justify-between py-2">
        <div className="flex items-center gap-2 text-gray-700">
          <div
            onClick={() => navigate("/")}
            className="p-2 rounded-full hover:bg-gray-200 cursor-pointer"
          >
            <IoMdArrowBack size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
            <BiArchiveIn size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
            <MdOutlineReport size={"20px"} />
          </div>
          <div
            onClick={deleteHandler}
            className="p-2 rounded-full hover:bg-gray-200 cursor-pointer"
          >
            <MdDeleteOutline size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
            <MdOutlineMarkEmailRead size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
            <MdOutlineWatchLater size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
            <MdOutlineAddTask size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
            <MdOutlineDriveFileMove size={"20px"} />
          </div>
          <div className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
            <IoMdMore size={"20px"} />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span>1 to 50</span>
          <MdKeyboardArrowLeft size={"24px"} />
          <MdKeyboardArrowRight size={"24px"} />
        </div>
      </div>

      <div className="h-[90vh] overflow-y-auto p-4">
        <div className="flex justify-between bg-white items-center gap-1">
          <div className="flex items-center gap-2">
            <h1 className="text-xl font-medium">{selectedEmail.subject}</h1>
            <span className="text-sm bg-gray-200 rounded-md px-2">Inbox</span>
          </div>
          <div className="flex-none text-gray-400 my-5 text-sm">
            <p>12 days ago</p>
          </div>
        </div>

        <div className="text-gray-500 text-sm">
          <h1>{selectedEmail.to}</h1>
          <span>to me</span>
        </div>

        <div className="my-10">
          <p>{selectedEmail.message}</p>
        </div>
      </div>
    </div>
  );
};

export default Email;
