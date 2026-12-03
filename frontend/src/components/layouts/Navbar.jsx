import { useState } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import SideMenu from "./SideMenu";

const Navbar = ({ activeMenu }) => {
  const [openSideMenu, setOpenSideMenu] = useState(false);

  return (
    <header className="sticky top-0 z-30 flex items-center gap-5 border-b border-gray-200/50 bg-white px-7 py-4 backdrop-blur-[2px] ">
      <button
        type="button"
        className="block text-black min-[1080px]:hidden"
        aria-label={openSideMenu ? "Close menu" : "Open menu"}
        aria-expanded={openSideMenu}
        onClick={() => setOpenSideMenu((isOpen) => !isOpen)}
      >
        {openSideMenu ? (
          <HiOutlineX className="text-2xl" />
        ) : (
          <HiOutlineMenu className="text-2xl" />
        )}
      </button>

      {/* <h2 className="text-lg font-medium text-black">Task Manager</h2> */}
    {/* <h2 className="text-lg font-bold leading-7 tracking-tight text-slate-900 sm:text-xl">
  Task<span className="ml-1.5 text-blue-600">Manager</span>
</h2> */}
<h2 className="text-lg font-bold leading-7 tracking-tight navbar-brand text-slate-900 sm:text-xl">
  Task{" "}<span className="ml-0.5 text-blue-600">Manager</span>
</h2>

      {openSideMenu && (
        <div className="absolute left-0 top-full bg-white shadow-md min-[1080px]:hidden">
          <SideMenu activeMenu={activeMenu} />
        </div>
      )}
    </header>
  );
};

export default Navbar;