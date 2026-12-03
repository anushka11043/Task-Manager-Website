import React, { useEffect, useState } from "react";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import { PRIORITY_DATA } from "../../utils/data";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import toast from "react-hot-toast";
import { useLocation, useNavigate } from "react-router-dom";
import moment from "moment";
import { LuTrash2 } from "react-icons/lu";
import SelectDropdown from "../../components/inputs/SelectDropdown";
import SelectUsers from "../../components/inputs/SelectUsers";
import TodoListInput from "../../components/inputs/TodoListInput";
import AddAttachmentsInput from "../../components/inputs/AddAttachmentsInput";
import DeleteAlert from "../../components/DeleteAlert";
import Modal from "../../components/Modal";

const CreateTask = () => {
  const location = useLocation();
  const { taskId } = location.state || {};
  const navigate = useNavigate();

  const [taskData, setTaskData] = useState({
    title: "",
    description: "",
    priority: "Low",
    dueDate: null,
    assignedTo: [],
    todoChecklist: [],
    attachments: [],
  });

  const [currentTask, setCurrentTask] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [openDeleteAlert, setOpenDeleteAlert] = useState(false);

  const handleValueChange = (key, value) => {
    setTaskData((prevData) => ({ ...prevData, [key]: value }));
  };

  const clearData = () => {
    setTaskData({
      title: "",
      description: "",
      priority: "Low",
      dueDate: null,
      assignedTo: [],
      todoChecklist: [],
      attachments: [],
    });
  };

  // Create Task
  const createTask = async () => {
     setLoading(true);

  try {
    const todoChecklist = taskData.todoChecklist.map((item) => ({
      text: item,
      completed: false,
    }));

    await axiosInstance.post(API_PATHS.TASKS.CREATE_TASK, {
      ...taskData,
      dueDate: new Date(taskData.dueDate).toISOString(),
      todoChecklist,
    });

    toast.success("Task Created Successfully");
    clearData();
  } catch (error) {
    console.error("Error creating task:", error);
    setError(error.response?.data?.message || "Could not create task.");
  } finally {
    setLoading(false);
  }
  };

  // Update Task
  const updateTask = async () => {
      setLoading(true);

  try {
    const todolist = taskData.todoChecklist?.map((item) => {
      const prevTodoChecklist = currentTask?.todoChecklist || [];
      const matchedTask = prevTodoChecklist.find((task) => task.text == item);

      return {
        text: item,
        completed: matchedTask ? matchedTask.completed : false,
      };
    });

    const response = await axiosInstance.put(
      API_PATHS.TASKS.UPDATE_TASK(taskId),
      {
        ...taskData,
        dueDate: new Date(taskData.dueDate).toISOString(),
        todoChecklist: todolist,
      }
    );

    toast.success("Task Updated Successfully");
  } catch (error) {
    console.error("Error creating task:", error);
    setLoading(false);
  } finally {
    setLoading(false);
  }

  };

  const handleSubmit = async () => {
    setError(null);

  if (!taskData.title?.trim()) {
    setError("Title is required.");
    return;
  }

  if (!taskData.description?.trim()) {
    setError("Description is required.");
    return;
  }

  if (!taskData.dueDate) {
    setError("Due date is required.");
    return;
  }

  if (!taskData.assignedTo?.length) {
    setError("Task not assigned to any member.");
    return;
  }

  if (!taskData.todoChecklist?.length) {
    setError("Add at least one todo task.");
    return;
  }

  if (taskId) {
    await updateTask();
    return;
  }

  await createTask();
  };

  // Get task info by ID
  const getTaskDetailsByID = async () => {
    try {
    const response = await axiosInstance.get(
      API_PATHS.TASKS.GET_TASK_BY_ID(taskId)
    );

    if (response.data) {
      const taskInfo = response.data;
      setCurrentTask(taskInfo);

      setTaskData((prevState) => ({
        title: taskInfo.title,
        description: taskInfo.description,
        priority: taskInfo.priority,
        dueDate: taskInfo.dueDate
          ? moment(taskInfo.dueDate).format("YYYY-MM-DD")
          : null,
        assignedTo: taskInfo?.assignedTo?.map((item) => item?._id) || [],
        todoChecklist:
          taskInfo?.todoChecklist?.map((item) => item?.text) || [],
        attachments: taskInfo?.attachments || [],
      }));
    }
  } catch (error) {
    console.error("Error fetching users:", error);
  }
  };

  // Delete Task
  const deleteTask = async () => {
    try {
    await axiosInstance.delete(API_PATHS.TASKS.DELETE_TASK(taskId));

    setOpenDeleteAlert(false);
    toast.success("Expense details deleted successfully");
    navigate('/admin/tasks')
  } catch (error) {
    console.error(
      "Error deleting expense:",
      error.response?.data?.message || error.message
    );
  }
    
  };

  useEffect(()=>{
    if(taskId){
      getTaskDetailsByID(taskId)
    }

    return () => {
      
    }
  }, [taskId])

  return (
    <DashboardLayout activeMenu="Create Task">
      <div className="mt-5">
        <div className="grid grid-cols-1 mt-4 md:grid-cols-4">
          <div className="form-card task-editor md:col-span-4 xl:col-span-3">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900 md:text-2xl">
                {taskId ? "Update Task" : "Create Task"}
              </h2>

              {taskId && (
                <button
                  type="button"
                  className="flex cursor-pointer items-center gap-1.5 rounded border border-rose-100 bg-rose-50 px-2 py-1 text-[13px] font-medium text-rose-500 hover:border-rose-300"
                  onClick={() => setOpenDeleteAlert(true)}
                >
                  <LuTrash2 className="text-base" />
                  Delete
                </button>
              )}
            </div>

            <div className="mt-4">
              <label
                htmlFor="task-title"
                className="text-xs font-medium text-slate-600"
              >
                Task Title
              </label>

              <input
                id="task-title"
                type="text"
                placeholder="Create App UI"
                className="form-input"
                value={taskData.title}
                onChange={({ target }) =>
                  handleValueChange("title", target.value)
                }
              />
            </div>
            <div className="mt-3">
  <label
    htmlFor="task-description"
    className="text-xs font-medium text-slate-600"
  >
    Description
  </label>

  <textarea
    id="task-description"
    placeholder="Describe task"
    className="form-input"
    rows={4}
    value={taskData.description}
    onChange={({ target }) =>
      handleValueChange("description", target.value)
    }
  />
       </div>

       <div className="grid grid-cols-12 gap-4 mt-2">
  <div className="min-w-0 col-span-12 sm:col-span-6 lg:col-span-4">
    <label className="text-xs font-medium text-slate-600">
      Priority
    </label>

    <SelectDropdown
      options={PRIORITY_DATA}
      value={taskData.priority}
      onChange={(value) => handleValueChange("priority", value)}
      placeholder="Select Priority"
    />
  </div>

  <div className="min-w-0 col-span-12 sm:col-span-6 lg:col-span-4">
  <label
    htmlFor="task-due-date"
    className="text-xs font-medium text-slate-600"
  >
    Due Date
  </label>

  <input
    id="task-due-date"
    type="date"
    className="form-input"
    value={taskData.dueDate ?? ""}
    onChange={({ target }) => handleValueChange("dueDate", target.value)}
  />
</div>

<div className="min-w-0 col-span-12 lg:col-span-4">
  <label className="text-xs font-medium text-slate-600">
    Assign To
  </label>

  <SelectUsers
    selectedUsers={taskData.assignedTo}
    setSelectedUsers={(value) => handleValueChange("assignedTo", value)}
  />
</div>

  
</div>

<div className="mt-3">
  <label className="text-xs font-medium text-slate-600">
    TODO Checklist
  </label>

  <TodoListInput
    todoList={taskData?.todoChecklist}
    setTodoList={(value) => handleValueChange("todoChecklist", value)}
  />
</div>


<div className="mt-3">
  <label className="text-xs font-medium text-slate-600">
    Add Attachments
  </label>

  <AddAttachmentsInput
    attachments={taskData?.attachments}
    setAttachments={(value) => handleValueChange("attachments", value)}
  />
</div>


{error && (
  <p className="mt-5 text-xs font-medium text-red-500">
    {error}
  </p>
)}

<div className="flex justify-end mt-7">
  <button
    type="button"
    className="w-full px-4 py-3 text-sm font-semibold text-white bg-blue-600 rounded-lg cursor-pointer hover:bg-blue-700 focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
    onClick={handleSubmit}
    disabled={loading}
  >
    {taskId ? "UPDATE TASK" : "CREATE TASK"}
  </button>
</div>

   </div>
        </div>
      </div>




      <Modal
  isOpen={openDeleteAlert}
  onClose={() => setOpenDeleteAlert(false)}
  title="Delete Task"
>
  <DeleteAlert
    content="Are you sure you want to delete this task?"
    onDelete={() => deleteTask()}
  />
</Modal>





      
    </DashboardLayout>
  );
};

export default CreateTask;