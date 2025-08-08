import React from "react";
import { RxHamburgerMenu } from "react-icons/rx";
import { IoIosSearch } from "react-icons/io";
import { MdOutlineContactSupport } from "react-icons/md";
import { IoSettings } from "react-icons/io5";
import { TbGridDots } from "react-icons/tb";
import Avatar from "react-avatar";
import {useSelector} from 'react-redux'

const Navbar = () => {
  const {user} = useSelector(store =>store.app)
  return (
    <div className="flex items-center justify-between mx-3 h-16">
      <div className="flex items-center gap-18">
        <div className="flex items-center gap-2">
          <div className="p-2 hover:bg-gray-200 rounded-full cursor-pointer">
            <RxHamburgerMenu />
          </div>
          <img className='w-25'src="https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/21939811/newgmaillogo.jpg?quality=90&strip=all&crop=0,0,100,100"/>

        </div>
      </div>
      {
        user && (
          <>
          <div className="w-[50%] mr-20">
        <div className="flex items-center bg-[#EAF1FB] px-2 py-2 rounded-full " >
            <IoIosSearch size={'35px'} className="text-gray-700 p-2"/>
             <input type="text" placeholder="Search Mail " className="rounded-full w-full bg-transparent outline-none px-1"/>
        </div>
       
      </div>
      <div className="flex items-center gap-2">
         <div className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
            <MdOutlineContactSupport size={'23px'}/>
         </div>
         <div className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
            <IoSettings size={'23px'}/>
         </div>
         <div className="p-2 rounded-full hover:bg-gray-200 cursor-pointer">
            <TbGridDots size={'23px'}/>
         </div>
       <Avatar src={user.profilephoto} size="35" round={true} />
      </div>
          </>
        )
      }
    </div>
  );
};

export default Navbar;
