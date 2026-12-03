import { useEffect, useState } from "react";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import Modal from "../Modal";
import { LuUsers } from "react-icons/lu";
import AvatarGroup from "../AvatarGroup";

const SelectUsers = ({ selectedUsers, setSelectedUsers }) => {
  const [allUsers, setAllUsers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [tempSelectedUsers, setTempSelectedUsers] = useState([]);

  const getAllUsers = async () => {
    try {
      const response = await axiosInstance.get(API_PATHS.USERS.GET_ALL_USERS);

      if (Array.isArray(response.data)) {
        setAllUsers(response.data);
      }
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  const toggleUserSelection = (userId) => {
    setTempSelectedUsers((prev) =>
      prev.includes(userId)
        ? prev.filter((id) => id !== userId)
        : [...prev, userId]
    );
  };

  const handleAssign = () => {
    setSelectedUsers(tempSelectedUsers);
    setIsModalOpen(false);
  };

  const selectedUserAvatars = allUsers
    .filter((user) => selectedUsers.includes(user._id))
    .map((user) => user.profileImageURL);

  useEffect(() => {
    getAllUsers();
  }, []);

  useEffect(() => {
    if (selectedUsers.length === 0) {
      setTempSelectedUsers([]);
    }
  }, [selectedUsers]);

  return (
      <div className="mt-2 space-y-4">
      {selectedUserAvatars.length === 0 && (
        <button
          type="button"
          className="card-btn"
          onClick={() => setIsModalOpen(true)}
        >
          <LuUsers className="text-sm" /> Add Members
        </button>
      )}

      {selectedUserAvatars.length > 0 && (
  <button
    type="button"
    className="cursor-pointer"
    aria-label="Edit selected members"
    onClick={() => {
      setTempSelectedUsers([...selectedUsers]);
      setIsModalOpen(true);
    }}
  >
    <AvatarGroup avatars={selectedUserAvatars} maxVisible={3} />
  </button>
)} 

      <Modal
  isOpen={isModalOpen}
  onClose={() => setIsModalOpen(false)}
  title="Select Users"
>
  <div className="space-y-4 h-[60vh] overflow-y-auto" >
    {allUsers.map((user) => (
  <div
    key={user._id}
    className="flex items-center gap-4 p-3 border-b border-gray-200"
  >
    <img
      src={user.profileImageURL || undefined}
      alt={user.name}
      className="object-cover w-10 h-10 rounded-full shrink-0"
    />

    <div className="flex-1 min-w-0">
      <p className="font-medium text-gray-800 dark:text-white">
        {user.name}
      </p>
      <p className="truncate text-[13px] text-gray-500">{user.email}</p>
    </div>

    <input
      type="checkbox"
      aria-label={`Select ${user.name}`}
      checked={tempSelectedUsers.includes(user._id)}
      onChange={() => toggleUserSelection(user._id)}
      className="w-4 h-4 cursor-pointer shrink-0 accent-blue-600"
    />
  </div>
))}
    </div>

    <div className="flex justify-end gap-4 pt-4">
  <button
    type="button"
    className="card-btn"
    onClick={() => setIsModalOpen(false)}
  >
    CANCEL
  </button>

  <button
    type="button"
    className="card-btn-fill"
    onClick={handleAssign}
  >
    DONE
  </button>
</div>

</Modal>
    </div>
    
    );
  
};

export default SelectUsers;