import { useContext as useRootContext } from "react";
import React from 'react'
import{BrowserRouter as Router,Routes, Route, Outlet, Navigate} from "react-router-dom";
import Dashboard from './pages/Admin/Dashboard';
import Login from './pages/Auth/Login';
import Signup from './pages/Auth/Signup';
import ManageTask from './pages/Admin/ManageTask';
import ManageUser from './pages/Admin/ManageUser';
import UserDashboard from './pages/User/UserDashboard';
import MyTask from './pages/User/MyTask';
import ViewTaskDetails from './pages/User/ViewTaskDetails';
import Createtask from './pages/Admin/Createtask';
import PrivateRoute from './routes/PrivateRoute';
import UserProvider, { UserContext } from './context/userContext';
import { Toaster } from 'react-hot-toast';


function App() {
  return (
   < UserProvider>
   
    <div>
      <Router>
        <Routes>
           
          <Route path='/login' element = {<Login/>}/>
           <Route path='/signUp' element = {<Signup/>}/>

           {/* Admin Routes */}
             <Route element={<PrivateRoute allowedRoles={["admin"]} />}>
          <Route path="/admin/dashboard" element={<Dashboard />} />
          <Route path="/admin/tasks" element={<ManageTask />} />
          <Route path="/admin/create-task" element={<Createtask />} />
          <Route path="/admin/users" element={<ManageUser />} />
        </Route>

            {/* user routes */}
            <Route element={<PrivateRoute allowedRoles={["user"]} />}>
          <Route path="/user/dashboard" element={<UserDashboard />} />
          <Route path="/user/tasks" element={<MyTask />} />
          <Route
            path="/user/task-details/:id"
            element={<ViewTaskDetails />}
          />
        </Route>

        {/* Default route */}
       <Route path="/" element={<Root/>}/>



         
        </Routes>
      </Router>
    </div>

    <Toaster
  toastOptions={{
    classname:"",
    style: {
      fontSize: "13px",
    },
  }}
/>
    </UserProvider>
  )
}

export default App

const Root = () =>{
  const {user,loading} = useRootContext(UserContext);
  if(loading)
    return <Outlet/>

  if(!user){
    return <Navigate to="/login"/>
  }

  return user.role === 'admin' ? <Navigate to="/admin/dashboard" /> : <Navigate to="/user/dashboard"/>;
}