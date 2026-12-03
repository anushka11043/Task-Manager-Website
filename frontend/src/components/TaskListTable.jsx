import moment from "moment";

const getStatusBadgeColor = (status) => {
  switch (status) {
    case "Completed":
      return "bg-green-100 text-green-500 border border-green-200";
    case "Pending":
      return "bg-purple-100 text-purple-500 border border-purple-200";
    case "In Progress":
      return "bg-cyan-100 text-cyan-500 border border-cyan-200";
    default:
      return "bg-gray-100 text-gray-500 border border-gray-200";
  }
};

const getPriorityBadgeColor = (priority) => {
  switch (priority) {
    case "High":
      return "bg-red-100 text-red-500 border border-red-200";
    case "Medium":
      return "bg-orange-100 text-orange-500 border border-orange-200";
    case "Low":
      return "bg-green-100 text-green-500 border border-green-200";
    default:
      return "bg-gray-100 text-gray-500 border border-gray-200";
  }
};

const TaskListTable = ({ tableData = [] }) => {
  return (
    <div className="p-0 mt-3 overflow-x-auto rounded-lg">
      <table className="min-w-full ">
        <thead>
          <tr className="text-left">
            {/* <th scope="col" className="px-4 py-3 font-medium text-gray-800 text-[13px]">Name</th> */}
             <th scope="col" className="px-4 py-3 text-[13px] font-semibold text-slate-900">Name</th>
            <th scope="col" className="px-4 py-3 text-[13px] font-semibold text-slate-900">Status</th>
            <th scope="col" className="px-4 py-3 text-[13px] font-semibold text-slate-900">Priority</th>
            <th scope="col" className="px-4 py-3 text-[13px] font-semibold text-slate-900">Created On</th>
          </tr>
        </thead>

        <tbody>
          {tableData.map((task) => (
            <tr key={task._id} className="border-t border-gray-200">
              {/* <td className="mx-3 my-4 text-gray-700 text-[13px] line-clamp-1 overflow-hidden">{task.title}</td> */}
              
              <td className="px-4 py-4 text-[13px] text-slate-700">
  <span className="line-clamp-1">{task.title}</span>
</td>

              <td className="px-4 py-4">
                <span
                  className={`inline-block whitespace-nowrap rounded px-2 py-1 text-xs ${getStatusBadgeColor(task.status)}`}
                >
                  {task.status}
                </span>
              </td>

              <td className="px-4 py-4">
                <span
                  className={`inline-block rounded px-2 py-1 text-xs ${getPriorityBadgeColor(task.priority)}`}
                >
                  {task.priority}
                </span>
              </td>

              {/* <td className="px-4 py-4 text-gray-700 text-[13px] text flex-nowrap hidden md:table-cell whitespace-nowrap"> */}
              <td className="whitespace-nowrap px-4 py-4 text-[13px] text-slate-700">
                {task.createdAt
                  ? moment(task.createdAt).format("Do MMM YYYY")
                  : "N/A"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TaskListTable;