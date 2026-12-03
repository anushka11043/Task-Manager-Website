import Task from "../models/Task.js";

const getTasks = async (req, res) => {
  try {
    const { status } = req.query;

    const accessFilter =
      req.user.role === "admin"
        ? {}
        : { assignedTo: req.user._id };

    const filter = {
      ...accessFilter,
      ...(status ? { status } : {}),
    };

    const taskDocuments = await Task.find(filter).populate(
      "assignedTo",
      "name email profileImageURL"
    );

    const tasks = taskDocuments.map((task) => ({
      ...task.toObject(),
      completedTodoCount: (task.todoCheckList ?? []).filter(
        (item) => item.completed
      ).length,
    }));

    const [allTasks, pendingTasks, inProgressTasks, completedTasks] =
      await Promise.all([
        Task.countDocuments(accessFilter),
        Task.countDocuments({ ...accessFilter, status: "Pending" }),
        Task.countDocuments({ ...accessFilter, status: "In Progress" }),
        Task.countDocuments({ ...accessFilter, status: "Completed" }),
      ]);

    res.json({
      tasks,
      statusSummary: {
        all: allTasks,
        pendingTasks,
        inProgressTasks,
        completedTasks,
      },
    });
  } catch (error) {
    res.status(500).json({
      message: "Server error",
      error: error.message,
    });
  }
};

const getTaskById = async(req,res) =>{
     try{

        const task = await Task.findById(req.params.id).populate(
            "assignedTo",
            "name email profileImageUrl"
        );

        if(!task){
           return res.status(404).json({message: "Task not found"});
        }

        res.json(task); 

    }catch(error){
        res.status(500).json({message: "Server error", error: error.message});
    }

}

const createTask = async(req,res) =>{
     try{

        const{
            title,
            description,
            priority,
            dueDate,
            assignedTo,
            attachments,
            todoCheckList,
        } = req.body;

        if(!Array.isArray(assignedTo)){
            return res.status(400).json({message: "assignedTo must be an array of user IDs"});
        }

        const task = await Task.create({
            title,
            description,
            priority,
            dueDate,
            assignedTo,
            createdBy: req.user._id,
            attachments,
            todoCheckList
        });

        res.status(201).json({message: "Task created successfully", task})

    }catch(error){
        res.status(500).json({message: "Server error", error: error.message});
    }

}

const updateTask = async(req,res) =>{
     try{

        const task = await Task.findById(req.params.id);

         if(!task){
           return res.status(404).json({message: "Task not found"});
        }

        task.title = req.body.title || task.title;
        task.description = req.body.description || task.description;
        task.priority = req.body.priority || task.priority;
        task.dueDate = req.body.dueDate || task.dueDate;
        task.todoCheckList = req.body.todoCheckList || task.todoCheckList;
         task.attachments = req.body.attachments || task.attachments;

         if(req.body.assignedTo){
            if(!Array.isArray(req.body.assignedTo)){
                return res.status(400).json({message: "Assigned to must be an arrays of user Ids "})
            };

            task.assignedTo = req.body.assignedTo;
         }

         const updateTask = await task.save();
         res.json({message: "Task updated successfully", updateTask});

    }catch(error){
        res.status(500).json({message: "Server error", error: error.message});
    }

}

const deleteTask = async(req,res)=>{
     try{
        const task = await Task.findById(req.params.id);
        if(!task){
            return res.status(404).json({message: "Task not found"});
        }

        await task.deleteOne();
        res.json({message: "Task deleted successfully"});

    }catch(error){
        res.status(500).json({message: "Server error", error: error.message});
    }

}

const updateTaskStatus = async(req,res)=>{
     try{

        const task = await Task.findById(req.params.id);
        if(!task){
            return res.status(404).json({message: "Task not found"});
        }

        const isAssigned = task.assignedTo.some(
            (userId) => userId.toString() === req.user._id.toString()
        );

        if(!isAssigned && req.user.role !== "admin"){
            return res.status(403).json({message: "Not authorized"});
        }

        task.status = req.body.status || task.status;

        if(task.status === "Completed"){
            task.todoCheckList.forEach((item) => (item.completed = true));
            task.progress = 100;
        }

        await task.save();
        res.json({message: "Task status updated", task});

    }catch(error){
        res.status(500).json({message: "Server error", error: error.message});
    }

}

const updateTaskChecklist = async(req,res)=>{
     try{

      const {todoCheckList} = req.body;

      const task = await Task.findById(req.params.id);

      if(!task){
        return res.status(404).json({message: "Task not found"});

      }

      if(!task.assignedTo.includes(req.user._id) && req.user.role !== "admin"){
        return res.status(403).json({message: "Not authorized to update checkList"});

      }

      task.todoCheckList = todoCheckList;

      const completedCount = task.todoCheckList.filter(
        (item) => item.completed
      ).length;

      const totalItems = task.todoCheckList.length;

      task.progress = totalItems > 0 ? Math.round((completedCount / totalItems) * 100 ) : 0;

      if(task.progress === 100){
        task.status = "Completed";
      }else if (task.progress > 0){
         task.status = "In Progress";
      }else{
         task.status = "pending";
      }

      await task.save();

      const updateTask = await Task.findById(req.params.id).populate(
        "assignedTo",
        "name email profileImageUrl"
      );

      res.json({message: "Task checklist updated", task:updateTask});



        

    }catch(error){
        res.status(500).json({message: "Server error", error: error.message});
    }

}

const getDashboardData = async(req,res)=>{
     try{

      const totalTasks = await Task.countDocuments();
      const pendingTasks = await Task.countDocuments({status : "Pending"});
      const completedTasks = await Task.countDocuments({status : "Completed"});
      const overdueTasks = await Task.countDocuments({status : {$ne : "Completed"},
      dueDate:
      {$lt : new Date()},
    });

    const taskStatuses = ["Pending", "In Progress", "Completed"];
    const taskDistributionRow = await Task.aggregate([{
      $group:{
        _id: "$status",
        count:{$sum : 1},
      },
    },
  ]);

  const taskDistribution = taskStatuses.reduce((acc, status) =>{
    const formattedKey = status.replace(/\s+/g, "");
    acc[formattedKey] = taskDistributionRow.find((item)=>item._id === status)?.count || 0;
    return acc;
  },{});

  taskDistribution["All"] = totalTasks;

  const taskPriorities = ["low", "Medium", "High"];
  const taskPriorityLevelsRaw = await Task.aggregate([
    {

  
    $group: {
      _id: "$priority",
      count :{$sum:1},
    },
  },
  ]);

  const taskPriorityLevels = taskPriorities.reduce((acc,priority)=>{
    acc[priority] = taskPriorityLevelsRaw.find((items)=>items._id === priority)?.count || 0;
    return acc;
  }, {});

  const recentTasks = await Task.find()
  .sort({createdAt: -1})
  .limit(10)
  .select("title status priority dueDate createdAt");

  res.status(200).json({
  statistics: {
    totalTasks,
    pendingTasks,
    completedTasks,
    overdueTasks,
  },
  charts: {
    taskDistribution,
    taskPriorityLevels,
  },
  recentTasks,
});

}catch(error){
        res.status(500).json({message: "Server error", error: error.message});
    }

}

const getUserDashboardData = async(req,res)=>{
     try{

      const userId = req.user._id; 


const totalTasks = await Task.countDocuments({ assignedTo: userId });
const pendingTasks = await Task.countDocuments({ assignedTo: userId, status: "Pending" });
const completedTasks = await Task.countDocuments({ assignedTo: userId, status: "Completed" });
const overdueTasks = await Task.countDocuments({
  assignedTo: userId,
  status: { $ne: "Completed" },
  dueDate: { $lt: new Date() },
});

// Task distribution by status
const taskStatuses = ["Pending", "In Progress", "Completed"];
const taskDistributionRaw = await Task.aggregate([
  { $match: { assignedTo: userId } },
  { $group: { _id: "$status", count: { $sum: 1 } } },
]);

const taskDistribution = taskStatuses.reduce((acc, status) => {
  const formattedKey = status.replace(/\s+/g, "");
  acc[formattedKey] =
    taskDistributionRaw.find((item) => item._id === status)?.count || 0;
  return acc;
}, {});

taskDistribution["All"] = totalTasks;

// Task distribution by priority
const taskPriorities = ["Low", "Medium", "High"];
const taskPriorityLevelsRaw = await Task.aggregate([
  { $match: { assignedTo: userId } },
  { $group: { _id: "$priority", count: { $sum: 1 } } },
]);

const taskPriorityLevels = taskPriorities.reduce((acc, priority) => {
  acc[priority] =
    taskPriorityLevelsRaw.find((item) => item._id === priority)?.count || 0;
  return acc;
}, {});

// Fetch recent 10 tasks for the logged-in user
const recentTasks = await Task.find({ assignedTo: userId })
  .sort({ createdAt: -1 })
  .limit(10)
  .select("title status priority dueDate createdAt");

res.status(200).json({
  statistics: {
    totalTasks,
    pendingTasks,
    completedTasks,
    overdueTasks,
  },
  charts: {
    taskDistribution,
    taskPriorityLevels,
  },
  recentTasks,
});

    }catch(error){
        res.status(500).json({message: "Server error", error: error.message});
    }

}

export {getTasks, getTaskById, getDashboardData,getUserDashboardData,createTask,updateTask,deleteTask,updateTaskStatus,updateTaskChecklist,}