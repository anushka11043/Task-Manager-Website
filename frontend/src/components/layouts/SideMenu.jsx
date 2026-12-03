import React, { useContext, useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { SIDE_MENU_DATA, SIDE_MENU_USER_DATA } from "../../utils/data";
import { UserContext } from "../../context/userContext";

const SideMenu = ({ activeMenu }) => {
  const { user, clearUser } = useContext(UserContext);
  const [sideMenuData, setSideMenuData] = useState([]);
  const navigate = useNavigate();

  const handleClick = (route) => {
    if (route === "logout") {
      handleLogout();
      return;
    }

    navigate(route);
  };

  const handleLogout = () => {
    clearUser();
    navigate("/login");
  };

  useEffect(() => {
    if (user) {
      setSideMenuData(
        user.role === "admin" ? SIDE_MENU_DATA : SIDE_MENU_USER_DATA
      );
    }
  }, [user]);

  return (
    <div className="sticky top-[61px] z-20 h-[calc(100vh-61px)] w-64 border-r border-gray-200/50 bg-white">
      <div className="flex flex-col items-center justify-center pt-5 mb-7">
        {/* <div className="relative"> */}
          <div
  className="overflow-hidden rounded-full shrink-0"
  style={{ width: 72, height: 72 }}
>
          <img
            src={user?.profileImageURL || undefined}
            alt="Profile Image"
            className="block h-full w-full scale-[1.45] object-cover object-center"
          />
        </div>

        {user?.role === "admin" && (
          <div className="mt-1 rounded bg-blue-600 px-3 py-0.5 text-[10px] font-medium text-white">
            Admin
          </div>
        )}

        <h5 className="mt-3 font-medium leading-6 text-gray-950">
          {user?.name || ""}
        </h5>

        <p className="text-[12px] text-gray-500">{user?.email || ""}</p>
      </div>

      {sideMenuData.map((item, index) => (
        <button
          key={`menu_${index}`}
          type="button"
          className={`mb-3 flex w-full cursor-pointer items-center gap-4 px-6 py-3 text-[15px] ${
  activeMenu === item.label
    ? "border-r-[3px] border-blue-600 bg-blue-50 text-blue-600"
    : "text-gray-900"
}`}
          onClick={() => handleClick(item.path)}
        >
          <item.icon className="text-xl" />
          {item.label}
        </button>
      ))}
    </div>
  );
};

export default SideMenu;