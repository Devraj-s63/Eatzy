import React, { useState } from "react";
import { RxCaretDown } from "react-icons/rx";

const Header = () => {
  const [toggle, setToggle] = useState(false);
  const ShowSidemenu = () => {
    setToggle(true);
  };
        const HideSideMenu = () => {
            setToggle(false);
        }
  return (
    <>
      <div
        className="Black-overlay w-full h-full fixed duration-500" onClick={HideSideMenu}
        style={{
          opacity: toggle ? 1 : 0,
          visibility: toggle ? "visible" : "hidden",
        }}>
        <div className="bg-white w-[400px] h-full absolute duration-[500ms]" style={{
            left: toggle ? 0 : "-100px",
        }}></div>
      </div>
      <header className="p-[15px] shadow-x1 text-[#686b78]">
        <div className="max-w-[1200px] mx-auto border border-gray-200 flex items-center">
          <div className="w-[100px]">
            <img src="images/logo.png" className="w-full" alt="" />
          </div>
          <div className="">
            <span className="border-[black] border-b-[3px] font-bold">
              gayatri
            </span>
            ,bhilwara,rajasthan
            <RxCaretDown
              onClick={ShowSidemenu}
              fontSize={25}
              className="inline font-bold text-[#fc8019] cursor-pointer"
            />
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
