import { AuthProvider } from "./context/AuthContext";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Navbar from "./components/Navbar";
import Roles from "./components/roles/Roles";
import Assign_roles from "./components/roles/Assign_roles";
import Users from "./components/users/Users";
import Admin from "./components/admin/Admin";
import PrivateRoutes from "./middleware/PrivateRoutes";
import Roles_view from "./components/roles/Roles_view";
import Edit_roles from "./components/roles/Edit_roles";
import User_view from "./components/users/User_view";
import Edit_User from "./components/users/Edit_users";
import Tester from "./components/tester/Tester";
import Developer from "./components/developer/Developer";
import User_Profile from "./components/users/User_Profile";
import Register from "./components/Register";
import User_status from "./components/users_status/User_status";
import DashboardPage from "./components/DashboardPage";
import Map2D from "./components/gis/Map2D";
import Map3D from "./components/gis/Map3D";
import ActivityLog from "./components/activities/ActivityLog";
const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route
            path="/"
            element={
              <PrivateRoutes>
                <Dashboard />
              </PrivateRoutes>
            }
          >
            <Route index element={<DashboardPage />}></Route>
            <Route
              path="navbar"
              element={
                <PrivateRoutes>
                  <Navbar />
                </PrivateRoutes>
              }
            />
            <Route
              path="roles"
              element={
                <PrivateRoutes>
                  <Roles />
                </PrivateRoutes>
              }
            />
            <Route
              path="edit_roles/:id"
              element={
                <PrivateRoutes>
                  <Edit_roles />
                </PrivateRoutes>
              }
            />
            <Route
              path="assign_roles"
              element={
                <PrivateRoutes>
                  <Assign_roles />
                </PrivateRoutes>
              }
            />
            <Route
              path="roles_view"
              element={
                <PrivateRoutes>
                  <Roles_view />
                </PrivateRoutes>
              }
            />
            <Route
              path="users"
              element={
                <PrivateRoutes>
                  <Users />
                </PrivateRoutes>
              }
            />
            <Route
              path="users_view"
              element={
                <PrivateRoutes>
                  <User_view />
                </PrivateRoutes>
              }
            />
            <Route
              path="edit_user/:id"
              element={
                <PrivateRoutes>
                  <Edit_User />
                </PrivateRoutes>
              }
            />
            <Route
              path="user_profile/:id"
              element={
                <PrivateRoutes>
                  <User_Profile />
                </PrivateRoutes>
              }
            />
            <Route
              path="tester"
              element={
                <PrivateRoutes>
                  <Tester />
                </PrivateRoutes>
              }
            />
            <Route
              path="developer"
              element={
                <PrivateRoutes>
                  <Developer />
                </PrivateRoutes>
              }
            />
            <Route
              path="users_status"
              element={
                <PrivateRoutes>
                  <User_status />
                </PrivateRoutes>
              }
            />
            <Route
              path="map2d"
              element={
                <PrivateRoutes>
                  <Map2D />
                </PrivateRoutes>
              }
            />
            <Route
              path="map3d"
              element={
                <PrivateRoutes>
                  <Map3D />
                </PrivateRoutes>
              }
            />
            <Route
              path="activity_log"
              element={
                <PrivateRoutes>
                  <ActivityLog />
                </PrivateRoutes>
              }
            />
            <Route path="admin" element={<Admin />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
