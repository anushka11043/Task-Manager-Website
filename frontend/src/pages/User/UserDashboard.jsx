import React, { useContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useUserAuth } from "../../hooks/useUserAuth";
import { UserContext } from "../../context/userContext";
import DashboardLayout from "../../components/layouts/DashboardLayout";
import axiosInstance from "../../utils/axiosInstance";
import { API_PATHS } from "../../utils/apiPaths";
import moment from "moment";
import { addThousandsSeparator } from "../../utils/helper";
import InfoCard from "../../components/Cards/InfoCard";
import TaskListTable from "../../components/TaskListTable";
import { LuArrowRight } from "react-icons/lu";
import CustomPieChart from "../../components/Charts/CustomPieChart";
import CustomBarChart from "../../components/Charts/CustomBarChart";

const COLORS = ["#8D51FF", "#00B8DB", "#7BCE00"];


const UserDashboard = () => {
  useUserAuth();

  const { user } = useContext(UserContext);
  const navigate = useNavigate();

  const [dashboardData, setDashboardData] = useState(null);
  const [pieChartData, setPieChartData] = useState([]);
  const [barChartData, setBarChartData] = useState([]);

  const prepareChartData = (data) => {
  const taskDistribution = data?.taskDistribution;
  const taskPriorityLevels = data?.taskPriorityLevels;

  const taskDistributionData = [
    { status: "Pending", count: taskDistribution?.Pending ?? 0 },
    { status: "In Progress", count: taskDistribution?.InProgress ?? 0 },
    { status: "Completed", count: taskDistribution?.Completed ?? 0 },
  ];

  setPieChartData(taskDistributionData);

  const priorityLevelData = [
    { priority: "Low", count: taskPriorityLevels?.Low ?? 0 },
    { priority: "Medium", count: taskPriorityLevels?.Medium ?? 0 },
    { priority: "High", count: taskPriorityLevels?.High ?? 0 },
  ];

  setBarChartData(priorityLevelData);
};

  const getDashboardData = async () => {
    try {
      const response = await axiosInstance.get(
        API_PATHS.TASKS.GET_USER_DASHBOARD_DATA
      );

      if (response.data) {
        setDashboardData(response.data);
        prepareChartData(response.data?.charts || null);
      }
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
    }
  };

  const onSeeMore = () =>{
    navigate(' /admin/tasks')
  }

  useEffect(() => {
  getDashboardData();

  return () => {}
}, []);

  return (
    <DashboardLayout activeMenu="Dashboard">
      <div className="my-5 card dashboard-enter">
        <div>
          <div className="col-span-3">
            {/* <h2 className="text-xl md:text-2xl"> */}
              <h2 className="text-xl font-bold text-slate-900 md:text-2xl">
              Good Morning! {user?.name}
            </h2>

            <p className="mt-1.5 text-xs text-gray-400 md:text-[13px]">
              {moment().format("dddd Do MMM YYYY")}
            </p>
          </div>
        </div>

        {/* <div className="grid grid-cols-2 gap-3 mt-5 sm:grid-cols-2 md:grid-cols-4 md:gap-6"> */}
        <div className="grid grid-cols-2 gap-3 mt-5 lg:grid-cols-4 lg:gap-6">
  <InfoCard
    label="Total Tasks"
    value={addThousandsSeparator(
      dashboardData?.charts?.taskDistribution?.All || 0
    )}
    color="bg-blue-600"
  />

   <InfoCard
    label="Pending Tasks"
    value={addThousandsSeparator(
      dashboardData?.charts?.taskDistribution?.Pending|| 0
    )}
    color="bg-violet-600"
  />

  <InfoCard
    label="In Progress Tasks"
    value={addThousandsSeparator(
      dashboardData?.charts?.taskDistribution?.InProgress|| 0
    )}
    color="bg-cyan-600"
  />

  <InfoCard
    label="Completed Tasks"
    value={addThousandsSeparator(
      dashboardData?.charts?.taskDistribution?.Completed|| 0
    )}
    color="bg-lime-600"
  />
  
</div>
      </div>

      {/* <div className="grid grid-cols-1 gap-6 my-4 md:grid-cols-2 md:my-6"> */}
      <div className="grid grid-cols-1 gap-6 my-4 lg:grid-cols-2 lg:my-6">

        <div className="min-w-0">
          <div className="card">
  <div className="flex items-center justify-between">
    {/* <h5 className="font-medium">Task Distribution</h5> */}
    <h5 className="text-base font-semibold text-slate-900 md:text-lg">Task Distribution</h5>
  </div>

  <CustomPieChart
    data={pieChartData}
    label="Total Balance"
    colors={COLORS}
  />
</div>
        </div>

         <div>
          <div className="card">
  <div className="flex items-center justify-between">
    <h5 className="text-base font-semibold text-slate-900 md:text-lg">Task Priority Levels</h5>
  </div>

  <CustomBarChart
    data={barChartData}
    label="Total Balance"
    colors={COLORS}
  />
</div>
        </div>


        
  <div className="min-w-0 lg:col-span-2">
    <div className="card">
      <div className="flex items-center justify-between">
        <h5 className="text-base font-semibold text-slate-900 md:text-lg">Recent Tasks</h5>

        <button type="button" className="card-btn" onClick={onSeeMore}>
          See All <LuArrowRight className="text-base" />
        </button>
      </div>

      {/* <TaskListTable tableData={dashboardData?.recentTasks || []} /> */}
      <div className="overflow-x-auto">
  <TaskListTable tableData={dashboardData?.recentTasks || []} />
</div>
    </div>
  </div>
</div>
    </DashboardLayout>
  );
};

export default UserDashboard;